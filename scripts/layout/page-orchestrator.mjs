import { escapeHtml } from "../generators/components/svg-pipeline.mjs";
import { renderHeroModule } from "../modules/hero.mjs";
import { renderInvariantsAnchorModule } from "../modules/invariants-anchor.mjs";
import { renderFlagshipProofModule } from "../modules/flagship-proof.mjs";
import { renderSystemProjectsModule } from "../modules/system-projects.mjs";
import { renderAgentFieldworkModule } from "../modules/agent-fieldwork.mjs";
import { renderCareerTimelineModule } from "../modules/career-timeline.mjs";
import { renderSkillsAboutModule } from "../modules/skills-about.mjs";
import { renderContactFooterModule } from "../modules/contact-footer.mjs";

export { escapeHtml };

const languages = ["en", "zh-TW"];
export const localize = (render, tag = "div", attributes = "") => languages.map(language =>
  `<${tag} lang="${language}" data-resume-locale="${language}" ${attributes}>${render(language)}</${tag}>`
).join("");

export const period = (start, end, language) => {
  const date = (value) => {
    if (value === "ongoing") return language === "en" ? "Ongoing" : "持續中";
    if (value.length === 4) return value;
    return new Intl.DateTimeFormat(language === "en" ? "en" : "zh-TW", { year: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${value}-01T00:00:00Z`));
  };
  return `${date(start)} – ${date(end)}`;
};

// Every rendered case carries its own triad in content/data; no fallback copy is kept here.
export const fallbackTriads = {};

export function renderAbRibbon(item, language, copy) {
  if (!item || !item.abTransformation) return "";
  const e = escapeHtml;
  const isEn = language === "en";
  const ab = item.abTransformation;
  const labelA = copy[language].ribbonLabelA || (isEn ? "A: PROBLEM" : "A: 問題定義");
  const labelLink = copy[language].ribbonLabelLink || (isEn ? "KEY LINK" : "關鍵環節");
  const labelB = copy[language].ribbonLabelB || (isEn ? "B: VALUE" : "B: 確定價值");

  return `<div class="resume-ab-ribbon resume-human-view">
    <div class="resume-ab-seg resume-ab-a">
      <span class="resume-ab-badge">${e(labelA)}</span>
      <span class="resume-ab-text">${e(ab.aInput[language] || ab.aInput.en)}</span>
    </div>
    <span class="resume-ab-sep" aria-hidden="true">➔</span>
    <div class="resume-ab-seg resume-ab-link">
      <span class="resume-ab-badge">${e(labelLink)}</span>
      <span class="resume-ab-text">${e(ab.weakestLink[language] || ab.weakestLink.en)}</span>
    </div>
    <span class="resume-ab-sep" aria-hidden="true">➔</span>
    <div class="resume-ab-seg resume-ab-b">
      <span class="resume-ab-badge">${e(labelB)}</span>
      <span class="resume-ab-text">${e(ab.bOutput[language] || ab.bOutput.en)}</span>
    </div>
  </div>`;
}

export function orchestrateResumePage({
  profile,
  cases,
  assets,
  prefix = ".",
  notes,
  manifest
}) {
  const e = escapeHtml;
  const copy = profile.copy;
  const career = new Map(profile.professional.map(item => [item.id, item]));
  const projects = new Map(cases.projects.map(item => [item.id, item]));
  const blurbs = new Map(profile.projects.map(item => [item.id, item]));
  const triads = profile.triads || fallbackTriads;

  const cvHref = language => `${prefix}/resume/${assets.locales[language].file}`;
  const caseHref = (id, language, walkthrough = false) => `${prefix}/projects/${id}.html?lang=${language}${walkthrough ? "#walkthrough" : ""}`;
  const cvAction = language => `<a class="resume-button" href="${e(cvHref(language))}" data-resume-cv download><span data-cv-download-label>${e(copy[language].cv)}</span><span data-cv-open-label>${e(copy[language].cvOpen)}</span></a>`;
  const nav = Object.keys(copy.en.nav).map(id => `<a href="#${id}">${localize(language => e(copy[language].nav[id]), "span")}</a>`).join("");
  const metric = (item, language) => item.metric ? item.metric[language].replaceAll("{value}", String(item.metric.value)) : item[language].result;
  const summary = (item, language) => item[language].summary.replaceAll("{cameraPairs}", String(item.system?.cameraPairs));

  // Determine active modules from manifest or default sequence
  const moduleMap = {
    hero: (lang) => renderHeroModule({ profile, copy, cvAction, localize, language: lang }),
    "invariants-anchor": (lang) => renderInvariantsAnchorModule({ language: lang }),
    "flagship-proof": (lang) => renderFlagshipProofModule({
      profile,
      career,
      triads,
      fallbackTriads,
      copy,
      language: lang,
      metric,
      period,
      renderAbRibbon,
    }),
    "agent-fieldwork": (lang) => renderAgentFieldworkModule({ language: lang }),
    "system-projects": (lang) => renderSystemProjectsModule({
      profile,
      projects,
      blurbs,
      triads,
      fallbackTriads,
      copy,
      language: lang,
      caseHref,
      renderAbRibbon,
      notes,
      prefix
    }),
    "career-timeline": (lang) => renderCareerTimelineModule({
      profile,
      copy,
      language: lang,
      metric,
      summary,
      period,
      localize
    }),
    "skills-about": (lang) => renderSkillsAboutModule({
      profile,
      copy,
      language: lang,
      period,
      prefix,
      localize
    }),
    "contact-footer": (lang) => renderContactFooterModule({
      profile,
      copy,
      language: lang,
      prefix,
      cvAction,
      cvHref,
      notes,
      localize
    })
  };

  const enabledModuleIds = manifest?.modules
    ? manifest.modules.filter(m => m.enabled !== false && m.id !== "impact-rail").sort((a, b) => (a.order || 0) - (b.order || 0)).map(m => m.id)
    : ["hero", "invariants-anchor", "flagship-proof", "agent-fieldwork", "system-projects", "career-timeline", "skills-about", "contact-footer"];

  const renderModuleContent = (moduleId) => {
    const fn = moduleMap[moduleId];
    if (!fn) return "";
    return localize(language => fn(language));
  };

  const renderedModules = enabledModuleIds.map(id => renderModuleContent(id)).join("\n");

  return `<a class="resume-skip" href="#content">${localize(language => e(copy[language].skip), "span")}</a>
<header class="resume-header"><div class="resume-header-inner"><a class="resume-logo" href="#top">${e(profile.identity.shortName)}</a>
<nav id="resume-navigation" class="resume-navigation" aria-label="Main navigation / 主要導覽">${nav}</nav>
<div class="resume-reading-controls" data-js-control><div class="resume-languages" role="group" aria-label="Reading language / 閱讀語言"><button type="button" data-resume-language="en" aria-pressed="true" disabled>EN</button><button type="button" data-resume-language="zh-TW" aria-pressed="false" disabled>繁體</button></div><button type="button" data-resume-theme aria-label="Switch to dark theme" disabled><span aria-hidden="true">◐</span></button><button type="button" class="resume-menu" data-resume-menu aria-label="Menu" aria-expanded="false" aria-controls="resume-navigation" disabled><span aria-hidden="true">☰</span></button></div></div></header>
<main id="content" class="resume-main" tabindex="-1">
${renderedModules}
</main>`;
}
