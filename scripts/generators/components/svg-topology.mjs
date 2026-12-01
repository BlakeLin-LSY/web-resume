import { escapeHtml } from "./svg-pipeline.mjs";

/**
 * Universal Sensor/Hardware Topology SVG Generator
 * Generates modular 4-stage optical pipeline topologies aligned with Blake's real MetGauge work.
 */
export function renderTopologySvg(options = {}, language = "en") {
  if (typeof options === "string") {
    language = options;
    options = {};
  }
  const isEn = language === "en";
  const e = escapeHtml;
  const l = (val) => typeof val === "object" && val !== null ? (isEn ? val.en : (val["zh-TW"] || val.en)) : String(val);

  const kicker = l(options.kicker || (isEn ? "Diagram" : "圖解"));
  const badge = l(options.badge || (isEn ? "24 cameras" : "24 台相機"));
  const title = l(options.title || (isEn ? "From cameras to a stitched measurement" : "從相機到拼接後的量測"));
  const caption = l(options.caption || "");
  const ariaLabel = l(options.ariaLabel || title);

  const markerId = `${options.markerId || "arrow-refined"}-${language}`;

  return `<div class="resume-diagram-container resume-human-view">
    <div class="resume-diagram-header">
      <div class="resume-diagram-kicker-group">
        <span class="resume-diagram-tag">${e(kicker)}</span>
        ${badge ? `<span class="resume-diagram-badge">${e(badge)}</span>` : ""}
      </div>
      <strong class="resume-diagram-title">${e(title)}</strong>
    </div>

    <div class="resume-svg-wrapper">
      <svg class="resume-svg-diagram" viewBox="0 0 760 160" role="img" aria-label="${e(ariaLabel)}" style="font-family:var(--resume-font,system-ui,-apple-system,sans-serif)">
        <defs>
          <marker id="${markerId}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 2 L 8 5 L 1 8 z" class="resume-arrow-head"/>
          </marker>
        </defs>

        <!-- Stage 1: Optical Sensor Array -->
        <g class="resume-node-group">
          <rect x="10" y="14" width="165" height="132" rx="8" class="resume-node-box"/>
          <rect x="18" y="22" width="85" height="18" rx="4" class="resume-node-pill"/>
          <text x="60" y="34" class="resume-pill-text" text-anchor="middle">${isEn ? "CAMERAS" : "相機"}</text>
          <text x="92" y="60" class="resume-node-title" text-anchor="middle">${isEn ? "12 stereo pairs" : "12 組立體相機"}</text>
          <text x="92" y="78" class="resume-node-subtitle" text-anchor="middle">${isEn ? "24 industrial cameras" : "24 台工業相機"}</text>
          <line x1="25" y1="92" x2="160" y2="92" class="resume-node-divider"/>
          <text x="92" y="110" class="resume-node-detail" text-anchor="middle">${isEn ? "mounted high" : "高處架設"}</text>
          <text x="92" y="128" class="resume-node-detail" text-anchor="middle">${isEn ? "" : ""}</text>
        </g>

        <!-- Connector 1 -->
        <g class="resume-connector">
          <line x1="175" y1="80" x2="209" y2="80" class="resume-flow-line" marker-end="url(#${markerId})"/>
        </g>

        <!-- Stage 2: Optical Calibration (Multi-camera optimization) -->
        <g class="resume-node-group">
          <rect x="210" y="14" width="155" height="132" rx="8" class="resume-node-box"/>
          <rect x="218" y="22" width="85" height="18" rx="4" class="resume-node-pill"/>
          <text x="260" y="34" class="resume-pill-text" text-anchor="middle">${isEn ? "CALIBRATION" : "光學校正"}</text>
          <text x="287" y="60" class="resume-node-title" text-anchor="middle">${isEn ? "Calibration" : "標定"}</text>
          <text x="287" y="78" class="resume-node-subtitle" text-anchor="middle">${isEn ? "intrinsic and extrinsic" : "內參與外參"}</text>
          <line x1="225" y1="92" x2="350" y2="92" class="resume-node-divider"/>
          <text x="287" y="110" class="resume-node-detail resume-stat-green" text-anchor="middle">${isEn ? "checked on a target" : "以標定靶檢查"}</text>
          <text x="287" y="128" class="resume-node-detail" text-anchor="middle">${isEn ? "" : ""}</text>
        </g>

        <!-- Connector 2 -->
        <g class="resume-connector">
          <line x1="365" y1="80" x2="399" y2="80" class="resume-flow-line" marker-end="url(#${markerId})"/>
        </g>

        <!-- Stage 3: 3D Engine & Disparity Mapping -->
        <g class="resume-node-group">
          <rect x="400" y="14" width="170" height="132" rx="8" class="resume-node-box"/>
          <rect x="408" y="22" width="90" height="18" rx="4" class="resume-node-pill"/>
          <text x="453" y="34" class="resume-pill-text" text-anchor="middle">${isEn ? "3D" : "3D"}</text>
          <text x="485" y="60" class="resume-node-title" text-anchor="middle">${isEn ? "Stereo depth" : "立體深度"}</text>
          <text x="485" y="78" class="resume-node-subtitle" text-anchor="middle">${isEn ? "C++ and Python" : "C++ 與 Python"}</text>
          <line x1="415" y1="92" x2="555" y2="92" class="resume-node-divider"/>
          <text x="485" y="110" class="resume-node-detail resume-stat-green" text-anchor="middle">${isEn ? "disparity to depth" : "視差轉深度"}</text>
          <text x="485" y="128" class="resume-node-detail" text-anchor="middle">${isEn ? "" : ""}</text>
        </g>

        <!-- Connector 3 -->
        <g class="resume-connector">
          <line x1="570" y1="80" x2="604" y2="80" class="resume-flow-line" marker-end="url(#${markerId})"/>
        </g>

        <!-- Stage 4: Large FOV Stitching & Factory Testing -->
        <g class="resume-node-group">
          <rect x="605" y="14" width="145" height="132" rx="8" class="resume-node-box resume-node-highlight"/>
          <rect x="613" y="22" width="90" height="18" rx="4" class="resume-node-pill resume-pill-highlight"/>
          <text x="658" y="34" class="resume-pill-text" text-anchor="middle">${isEn ? "RESULT" : "結果"}</text>
          <text x="677" y="60" class="resume-node-title resume-title-highlight" text-anchor="middle">${isEn ? "Stitching" : "拼接"}</text>
          <text x="677" y="78" class="resume-node-subtitle" text-anchor="middle">${isEn ? "views aligned" : "多視角對齊"}</text>
          <line x1="620" y1="92" x2="735" y2="92" class="resume-node-divider"/>
          <text x="677" y="110" class="resume-node-detail resume-stat-green" text-anchor="middle">${isEn ? "factory testing" : "工廠測試"}</text>
          <text x="677" y="128" class="resume-node-detail" text-anchor="middle">${isEn ? "" : ""}</text>
        </g>
      </svg>
    </div>

    ${caption ? `<p class="resume-diagram-caption">${e(caption)}</p>` : ""}
  </div>`;
}
