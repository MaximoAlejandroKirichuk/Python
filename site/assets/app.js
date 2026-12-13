(() => {
  "use strict";

  // Per-site configuration (set in index.html before this script runs).
  const META = window.COURSE_META || {};
  const STORAGE_KEY = META.storageKey || "mda-final-progress-v1";
  const UNIT_LABEL = META.unitLabel || "Unidad";
  const UNIT_PLURAL = META.unitPlural || "unidades";
  const UNIT_SHORT = META.unitShort || "U";
  const ALL_LABEL = META.allLabel || `Todas las ${UNIT_PLURAL}`;
  const SECTION_PLURAL = META.sectionPlural || "secciones";
  // "section": one roadmap row per section, with a heading per unit.
  // "unit-split": one row per unit; first section on the left, the rest on the right.
  const ROW_MODE = META.rowMode || "section";

  const units = (window.COURSE_UNITS || []).slice().sort((a, b) => a.number - b.number);

  // Flat topic index in reading order: drives prev/next navigation and counters.
  const entries = [];
  for (const unit of units) {
    for (const section of unit.sections) {
      for (const topic of section.topics) entries.push({ topic, section, unit });
    }
  }
  entries.forEach((entry, index) => (entry.index = index));
  const byId = new Map(entries.map((entry) => [entry.topic.id, entry]));

  let progress = loadProgress();
  let activeTopicId = null;
  let activeTab = "material";
  const quizState = new Map(); // topicId -> Map(questionIndex -> chosen option index)

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const escapeHtml = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const plainText = (s) =>
    String(s)
      .replace(/<[^>]+>/g, "")
      .replace(/\\\(|\\\)|\\\[|\\\]/g, "")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&amp;/g, "&");
  const normalize = (s) =>
    plainText(s)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "");

  // ---------- Persistence ----------
  function loadProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return raw && typeof raw === "object" ? raw : {};
    } catch {
      return {};
    }
  }
  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      /* storage unavailable: progress lives only in memory */
    }
  }
  const getStatus = (id) => progress[id] || "none";

  function setStatus(id, next) {
    const resolved = getStatus(id) === next ? "none" : next;
    if (resolved === "none") delete progress[id];
    else progress[id] = resolved;
    saveProgress();
    syncAllUI();
  }

  // ---------- Math ----------
  function renderMath(root) {
    if (!root || typeof window.renderMathInElement !== "function") return;
    window.renderMathInElement(root, {
      delimiters: [
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false },
      ],
      throwOnError: false,
    });
  }
  function texToHtml(tex) {
    if (window.katex) return window.katex.renderToString(tex, { displayMode: true, throwOnError: false });
    return `<code>${escapeHtml(tex)}</code>`;
  }

  // ---------- Header cards ----------
  function renderHeader() {
    const allBtn = `
      <button type="button" class="block-btn is-active" data-block-filter="all">
        <span>${escapeHtml(ALL_LABEL)}<span class="block-btn-sub">Mapa completo (${units.length} ${escapeHtml(UNIT_PLURAL)})</span></span>
        <span class="block-count-pill" data-block-count="all">0/0</span>
      </button>`;
    const unitBtns = units
      .map((unit) => {
        const count = unit.sections.reduce((n, s) => n + s.topics.length, 0);
        return `
          <button type="button" class="block-btn" data-block-filter="${escapeHtml(unit.id)}">
            <span>${escapeHtml(UNIT_LABEL)} ${unit.number} · ${unit.title}<span class="block-btn-sub">${unit.sections.length} ${escapeHtml(SECTION_PLURAL)} · ${count} temas</span></span>
            <span class="block-count-pill" data-block-count="${escapeHtml(unit.id)}">0/0</span>
          </button>`;
      })
      .join("");
    $("#block-filter-list").innerHTML = allBtn + unitBtns;

    $("#quick-jump-grid").innerHTML = units
      .map(
        (unit) =>
          `<a class="quick-jump-link" href="#${escapeHtml(unit.id)}" title="${escapeHtml(plainText(unit.title))}">${escapeHtml(UNIT_SHORT)}${unit.number}</a>`
      )
      .join("");
  }

  // ---------- Roadmap canvas ----------
  function topicNodeHtml(topic, { variant = "sub", fullWidth = false, connector = false } = {}) {
    const name = escapeHtml(plainText(topic.title));
    const nodeClass = ["roadmap-node", "roadmap-node--sub", variant === "compact" ? "roadmap-node--compact" : ""]
      .filter(Boolean)
      .join(" ");
    const id = escapeHtml(topic.id);
    return `
      <div class="node-wrapper${fullWidth ? " node-wrapper--full" : ""}" data-topic-id="${id}" data-status="none"${connector ? ` data-connector-target="${id}"` : ""}>
        <div class="status-popover" role="group" aria-label="Estado de ${name}">
          <button type="button" class="popover-btn" data-status-action="learning" data-topic-target="${id}" title="Marcar como Estudiando"><span aria-hidden="true">📖</span> Estudiando</button>
          <button type="button" class="popover-btn" data-status-action="done" data-topic-target="${id}" title="Marcar como Listo"><span aria-hidden="true">✓</span> Listo</button>
          <button type="button" class="popover-btn" data-status-action="skip" data-topic-target="${id}" title="Omitir tema"><span aria-hidden="true">✕</span> Omitir</button>
        </div>
        <button type="button" class="${nodeClass}" data-open-topic="${id}" aria-label="Estudiar ${name}">
          <span class="node-label">${topic.title}</span>
          <span class="node-status-badge" data-badge-for="${id}" aria-hidden="true">›</span>
        </button>
      </div>`;
  }

  function codeNumber(code, last) {
    const nums = String(code).match(/[A-Z]?\d+(?:\.\d+)*/g);
    if (!nums) return String(code);
    return last ? nums[nums.length - 1] : nums[0];
  }

  function groupBoxHtml(groupId, title, topics) {
    const short = topics.every((t) => plainText(t.title).length <= 24);
    const grid = topics.length % 2 === 0 && short;
    const items = topics
      .map((t) => topicNodeHtml(t, { variant: grid ? "compact" : "sub", fullWidth: true }))
      .join("");
    return `
      <div class="topic-group-box" data-connector-target="${escapeHtml(groupId)}">
        <h3 class="topic-group-title">${title}</h3>
        <div class="${grid ? "topic-group-items--grid" : "topic-group-items--stack"}">${items}</div>
      </div>`;
  }

  // A side with few topics shows them as single nodes; a longer one keeps the
  // first topic on its own and groups the rest in a box, like the reference map.
  function sideHtml(sideId, topics) {
    if (topics.length <= 3) return topics.map((t) => topicNodeHtml(t, { connector: true })).join("");
    const [first, ...rest] = topics;
    const from = codeNumber(rest[0].code, false);
    const to = codeNumber(rest[rest.length - 1].code, true);
    const title = from === to ? `Tema ${escapeHtml(from)}` : `Temas ${escapeHtml(from)} – ${escapeHtml(to)}`;
    return topicNodeHtml(first, { connector: true }) + groupBoxHtml(`${sideId}-group`, title, rest);
  }

  function centerNodeHtml(key, tag, label, topicIds) {
    return `
      <div class="node-wrapper" data-center-key="${escapeHtml(key)}" data-center-topics="${escapeHtml(topicIds.join(" "))}" data-status="none">
        <button type="button" class="roadmap-node roadmap-node--center" data-open-topic="${escapeHtml(topicIds[0])}" aria-label="Estudiar ${escapeHtml(plainText(label))}">
          <span class="node-unit-tag">${tag}</span>
          <span class="node-label">${label}</span>
          <span class="node-status-badge" data-center-badge aria-hidden="true">›</span>
        </button>
      </div>`;
  }

  function rowHtml({ id, unitId, key, tag, label, topics, left, right }) {
    return `
      <div class="rama-row"${id ? ` id="${escapeHtml(id)}"` : ""} data-unit-id="${escapeHtml(unitId)}">
        <div class="branch-col branch-col--left" data-branch-side="left">${left}</div>
        <div class="center-col">${centerNodeHtml(key, tag, label, topics.map((t) => t.id))}</div>
        <div class="branch-col branch-col--right" data-branch-side="right">${right}</div>
      </div>`;
  }

  function renderCanvas() {
    const parts = [];
    for (const unit of units) {
      const tag = `${escapeHtml(UNIT_LABEL)} ${unit.number}`;

      if (ROW_MODE === "unit-split") {
        const [leftSection, ...rightSections] = unit.sections;
        const sectionBox = (section) => groupBoxHtml(section.id, section.title, section.topics);
        parts.push(
          rowHtml({
            id: unit.id,
            unitId: unit.id,
            key: unit.id,
            tag,
            label: `${unit.number}. ${unit.title}`,
            topics: unit.sections.flatMap((s) => s.topics),
            left: leftSection ? sectionBox(leftSection) : "",
            right: rightSections.map(sectionBox).join(""),
          })
        );
        continue;
      }

      parts.push(`
        <div class="unit-heading-row" id="${escapeHtml(unit.id)}" data-unit-id="${escapeHtml(unit.id)}">
          <div class="unit-heading">
            <span class="unit-heading-kicker">${tag}</span>
            <span class="unit-heading-title">${unit.title}</span>
          </div>
        </div>`);
      for (const section of unit.sections) {
        const split = Math.floor(section.topics.length / 2);
        parts.push(
          rowHtml({
            unitId: unit.id,
            key: section.id,
            tag,
            label: `${escapeHtml(section.number)}. ${section.title}`,
            topics: section.topics,
            left: sideHtml(`${section.id}-left`, section.topics.slice(0, split)),
            right: sideHtml(`${section.id}-right`, section.topics.slice(split)),
          })
        );
      }
    }
    $("#roadmap-canvas").insertAdjacentHTML("beforeend", parts.join(""));
  }

  // ---------- Status sync ----------
  const badgeSymbol = (status) => ({ done: "✓", learning: "•", skip: "✕" })[status] || "›";

  function centerStatus(ids) {
    const statuses = ids.map(getStatus);
    if (statuses.every((s) => s === "done")) return "done";
    if (statuses.every((s) => s === "skip")) return "skip";
    if (statuses.some((s) => s !== "none")) return "learning";
    return "none";
  }

  function syncAllUI() {
    $$(".node-wrapper[data-topic-id]").forEach((wrapper) => {
      const status = getStatus(wrapper.dataset.topicId);
      wrapper.dataset.status = status;
      const badge = wrapper.querySelector("[data-badge-for]");
      if (badge) badge.textContent = badgeSymbol(status);
      wrapper.querySelectorAll(".popover-btn[data-status-action]").forEach((btn) => {
        btn.classList.toggle("is-selected", btn.dataset.statusAction === status);
      });
    });

    $$(".node-wrapper[data-center-key]").forEach((wrapper) => {
      const status = centerStatus(wrapper.dataset.centerTopics.split(" "));
      wrapper.dataset.status = status;
      const badge = wrapper.querySelector("[data-center-badge]");
      if (badge) badge.textContent = badgeSymbol(status);
    });

    let done = 0;
    let learning = 0;
    let skip = 0;
    const perUnit = new Map(units.map((u) => [u.id, { done: 0, total: 0 }]));
    for (const { topic, unit } of entries) {
      const s = getStatus(topic.id);
      const bucket = perUnit.get(unit.id);
      bucket.total += 1;
      if (s === "done") {
        done += 1;
        bucket.done += 1;
      } else if (s === "learning") learning += 1;
      else if (s === "skip") skip += 1;
    }
    const total = entries.length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    $("#global-progress-fill").style.width = `${pct}%`;
    $("#global-progress-text").textContent = `${done} / ${total} listos (${pct}%)`;
    $("#global-progress-breakdown").innerHTML = `<span>${learning} estudiando</span><span>·</span><span>${skip} omitidos</span>`;

    $$("[data-block-count]").forEach((pill) => {
      const key = pill.dataset.blockCount;
      const c = key === "all" ? { done, total } : perUnit.get(key);
      if (c) pill.textContent = `${c.done}/${c.total}`;
    });

    if (activeTopicId) {
      const status = getStatus(activeTopicId);
      $$(".drawer-status-btn[data-drawer-status]").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.drawerStatus === status);
      });
    }
  }

  // ---------- Drawer content ----------
  function sectionName(section) {
    return section.number && ROW_MODE === "section" ? `${escapeHtml(section.number)}. ${section.title}` : section.title;
  }

  function metaPill({ section, unit }) {
    return `<div class="drawer-meta-pill">${escapeHtml(UNIT_LABEL)} ${unit.number} · ${unit.title} · ${sectionName(section)}</div>`;
  }

  function materialHtml(entry) {
    const { topic } = entry;
    const parts = [metaPill(entry)];
    parts.push(`<h2 class="drawer-title" id="drawer-topic-title"><span class="drawer-title-code">${escapeHtml(topic.code)}</span>${topic.title}</h2>`);
    parts.push(`<p class="drawer-summary">${topic.summary}</p>`);

    parts.push(`
      <section class="drawer-section">
        <h3 class="drawer-section-title">📌 Conceptos clave</h3>
        <ul class="keypoints-list">${topic.keyPoints.map((kp) => `<li><strong>${kp.term}:</strong> ${kp.text}</li>`).join("")}</ul>
      </section>`);

    if (topic.formulas && topic.formulas.length) {
      parts.push(`
        <section class="drawer-section">
          <h3 class="drawer-section-title">📐 Fórmulas y reglas</h3>
          ${topic.formulas
            .map((f) => `<div class="formula-card"><div class="formula-label">${f.label}</div><div class="formula-expr">${texToHtml(f.tex)}</div></div>`)
            .join("")}
        </section>`);
    }

    if (topic.table) {
      const t = topic.table;
      parts.push(`
        <section class="drawer-section">
          <h3 class="drawer-section-title">⚖️ ${t.title || "Cuadro comparativo"}</h3>
          <div class="comparison-table-wrap">
            <table class="comparison-table">
              <thead><tr>${t.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
              <tbody>${t.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>
        </section>`);
    }

    if (topic.example) {
      const ex = topic.example;
      parts.push(`
        <section class="drawer-section">
          <h3 class="drawer-section-title">🧪 ${ex.title}</h3>
          <div class="example-box example-box--rich">
            ${ex.statement ? `<p>${ex.statement}</p>` : ""}
            <ol>${ex.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
            ${ex.result ? `<div class="example-result">${ex.result}</div>` : ""}
          </div>
        </section>`);
    }

    if (topic.examTip) {
      parts.push(`
        <div class="exam-tip-box">
          <h3 class="exam-tip-title">🎯 Clave de Final / Justificación teórica</h3>
          <p class="exam-tip-text">${topic.examTip}</p>
        </div>`);
    }

    parts.push(`
      <section class="drawer-section">
        <h3 class="drawer-section-title">📚 Fuentes del cuaderno NotebookLM</h3>
        <div class="resource-list">${topic.sources
          .map((s) => {
            const kind = /\.pdf$/i.test(s) ? "PDF" : "Guía";
            return `<div class="resource-row"><span class="resource-badge resource-badge--${kind}">${kind}</span><span>${escapeHtml(s)}</span></div>`;
          })
          .join("")}</div>
      </section>`);
    return parts.join("");
  }

  // Deterministic Fisher–Yates shuffle seeded by a string (FNV-1a + xorshift),
  // so the correct option is not always in the same slot but stays stable.
  function optionOrder(seed, n) {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const idx = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      h ^= h << 13;
      h ^= h >>> 17;
      h ^= h << 5;
      const j = (h >>> 0) % (i + 1);
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    return idx;
  }

  function quizHtml(entry) {
    const { topic } = entry;
    const answers = quizState.get(topic.id) || new Map();
    const correct = [...answers.entries()].filter(([qi, chosen]) => topic.quiz[qi].answer === chosen).length;
    const cards = topic.quiz
      .map((q, qi) => {
        const chosen = answers.get(qi);
        const answered = chosen !== undefined;
        const options = optionOrder(`${topic.id}:${qi}`, q.options.length)
          .map((oi) => {
            let cls = "quiz-option-btn";
            let prefix = "";
            if (answered && oi === q.answer) {
              cls += " is-correct";
              prefix = "✓ ";
            } else if (answered && oi === chosen) {
              cls += " is-wrong";
              prefix = "✗ ";
            }
            return `<button type="button" class="${cls}" data-quiz-question="${qi}" data-quiz-option="${oi}" ${answered ? "disabled" : ""}>${prefix}${q.options[oi]}</button>`;
          })
          .join("");
        const explanation = answered
          ? `<div class="quiz-explanation">${
              chosen === q.answer ? '<strong class="is-ok">✓ Correcto.</strong>' : '<strong class="is-bad">✗ Incorrecto.</strong>'
            } ${q.explain}</div>`
          : "";
        return `<div class="quiz-card"><p class="quiz-question">${qi + 1}. ${q.q}</p><div class="quiz-options">${options}</div>${explanation}</div>`;
      })
      .join("");

    return `
      ${metaPill(entry)}
      <h2 class="drawer-title" id="drawer-topic-title">Autoevaluación: ${topic.title}</h2>
      <div class="quiz-score-bar">
        <span>Respondidas: ${answers.size} / ${topic.quiz.length} · Correctas: ${correct}</span>
        <button type="button" class="btn-reset" id="quiz-retry-btn">Reintentar</button>
      </div>
      ${cards}`;
  }

  const shortNavLabel = (topic) => {
    const text = plainText(topic.title);
    return text.length > 38 ? `${text.slice(0, 36)}…` : text;
  };

  function renderDrawerContent() {
    const entry = activeTopicId && byId.get(activeTopicId);
    if (!entry) return;
    const body = $("#drawer-body");
    const tabMaterial = $("#tab-material");
    const tabQuiz = $("#tab-quiz");
    tabMaterial.classList.toggle("is-active", activeTab === "material");
    tabMaterial.setAttribute("aria-selected", String(activeTab === "material"));
    tabQuiz.classList.toggle("is-active", activeTab === "quiz");
    tabQuiz.setAttribute("aria-selected", String(activeTab === "quiz"));
    tabQuiz.textContent = `Autoevaluación (${entry.topic.quiz.length})`;

    body.innerHTML = activeTab === "quiz" ? quizHtml(entry) : materialHtml(entry);
    renderMath(body);

    const prev = entries[entry.index - 1];
    const next = entries[entry.index + 1];
    const prevBtn = $("#drawer-prev-btn");
    const nextBtn = $("#drawer-next-btn");
    prevBtn.disabled = !prev;
    prevBtn.textContent = prev ? `← ${shortNavLabel(prev.topic)}` : "← Anterior";
    nextBtn.disabled = !next;
    nextBtn.textContent = next ? `${shortNavLabel(next.topic)} →` : "Siguiente →";

    body.scrollTop = 0;
    syncAllUI();
  }

  function openTopic(id, tab = "material") {
    if (!byId.has(id)) return;
    const drawer = $("#study-drawer");
    const backdrop = $("#drawer-backdrop");
    activeTopicId = id;
    activeTab = tab;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
    });
    history.replaceState(null, "", `#tema=${encodeURIComponent(id)}`);
    renderDrawerContent();
  }

  function closeDrawer() {
    const drawer = $("#study-drawer");
    drawer.classList.remove("is-open");
    $("#drawer-backdrop").classList.remove("is-open");
    activeTopicId = null;
    history.replaceState(null, "", location.pathname + location.search);
    setTimeout(() => {
      if (!activeTopicId) drawer.hidden = true;
    }, 220);
  }

  function step(delta) {
    const entry = activeTopicId && byId.get(activeTopicId);
    const target = entry && entries[entry.index + delta];
    if (target) openTopic(target.topic.id, "material");
  }

  // ---------- Search ----------
  const searchIndex = entries.map((entry) => ({
    entry,
    haystack: normalize(
      [
        entry.topic.code,
        entry.topic.title,
        entry.topic.summary,
        entry.unit.title,
        entry.section.title,
        ...entry.topic.keyPoints.map((kp) => `${kp.term} ${kp.text}`),
      ].join(" ")
    ),
  }));

  function updateSearch(query) {
    const results = $("#topic-search-results");
    const q = normalize(query.trim());
    if (!q) {
      results.hidden = true;
      results.innerHTML = "";
      return;
    }
    const terms = q.split(/\s+/);
    const matches = searchIndex.filter(({ haystack }) => terms.every((t) => haystack.includes(t))).slice(0, 8);
    if (!matches.length) {
      results.innerHTML = `<div class="search-result-item"><span class="search-result-meta">Sin coincidencias para "${escapeHtml(query)}"</span></div>`;
      results.hidden = false;
      return;
    }
    results.innerHTML = matches
      .map(
        ({ entry: { topic, unit } }) => `
          <button type="button" class="search-result-item" data-search-topic="${escapeHtml(topic.id)}">
            <span class="search-result-title">${escapeHtml(topic.code)} · ${topic.title}</span>
            <span class="search-result-meta">${escapeHtml(UNIT_LABEL)} ${unit.number} · ${unit.title}</span>
          </button>`
      )
      .join("");
    results.hidden = false;
    renderMath(results);
  }

  // ---------- Connectors (spine + dotted curved branches) ----------
  function drawConnectors() {
    const canvas = $("#roadmap-canvas");
    const svg = $("#connector-layer");
    if (!canvas || !svg) return;
    if (window.innerWidth <= 960) {
      svg.innerHTML = "";
      return;
    }
    const canvasRect = canvas.getBoundingClientRect();
    const width = canvas.scrollWidth;
    const height = canvas.scrollHeight;
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.setAttribute("width", String(width));
    svg.setAttribute("height", String(height));

    const branchStroke = 'fill="none" stroke="#B81D4E" stroke-width="2.4" stroke-dasharray="4 5" stroke-linecap="round"';
    const parts = [];
    const centers = [];

    for (const row of $$(".rama-row", canvas)) {
      const center = $(".center-col .roadmap-node--center", row);
      if (!center) continue;
      const c = center.getBoundingClientRect();
      centers.push(c);
      const cxLeft = c.left - canvasRect.left;
      const cxRight = c.right - canvasRect.left;
      const cy = c.top + c.height / 2 - canvasRect.top;

      $$(".branch-col--left [data-connector-target]", row).forEach((target) => {
        const t = target.getBoundingClientRect();
        const tx = t.right - canvasRect.left;
        const ty = t.top + t.height / 2 - canvasRect.top;
        const dx = Math.abs(cxLeft - tx) * 0.45;
        parts.push(`<path d="M ${cxLeft} ${cy} C ${cxLeft - dx} ${cy}, ${tx + dx} ${ty}, ${tx} ${ty}" ${branchStroke} />`);
      });
      $$(".branch-col--right [data-connector-target]", row).forEach((target) => {
        const t = target.getBoundingClientRect();
        const tx = t.left - canvasRect.left;
        const ty = t.top + t.height / 2 - canvasRect.top;
        const dx = Math.abs(tx - cxRight) * 0.45;
        parts.push(`<path d="M ${cxRight} ${cy} C ${cxRight + dx} ${cy}, ${tx - dx} ${ty}, ${tx} ${ty}" ${branchStroke} />`);
      });
    }

    if (centers.length) {
      const first = centers[0];
      const fx = first.left + first.width / 2 - canvasRect.left;
      parts.unshift(`<line x1="${fx}" y1="0" x2="${fx}" y2="${first.top - canvasRect.top}" stroke="#881230" stroke-width="3" />`);
    }
    for (let i = 0; i < centers.length - 1; i += 1) {
      const a = centers[i];
      const b = centers[i + 1];
      parts.unshift(
        `<line x1="${a.left + a.width / 2 - canvasRect.left}" y1="${a.bottom - canvasRect.top}" x2="${b.left + b.width / 2 - canvasRect.left}" y2="${b.top - canvasRect.top}" stroke="#881230" stroke-width="3" />`
      );
    }
    svg.innerHTML = parts.join("");
  }

  // ---------- Events ----------
  function bindEvents() {
    document.addEventListener("click", (event) => {
      const target = event.target;

      const statusBtn = target.closest(".popover-btn[data-status-action]");
      if (statusBtn) {
        event.stopPropagation();
        setStatus(statusBtn.dataset.topicTarget, statusBtn.dataset.statusAction);
        statusBtn.blur();
        return;
      }

      const openBtn = target.closest("[data-open-topic]");
      if (openBtn) {
        openTopic(openBtn.dataset.openTopic, "material");
        return;
      }

      const quizOpt = target.closest("[data-quiz-question]");
      if (quizOpt && activeTopicId) {
        const answers = quizState.get(activeTopicId) || new Map();
        answers.set(Number(quizOpt.dataset.quizQuestion), Number(quizOpt.dataset.quizOption));
        quizState.set(activeTopicId, answers);
        renderDrawerContent();
        return;
      }

      if (target.id === "quiz-retry-btn" && activeTopicId) {
        quizState.delete(activeTopicId);
        renderDrawerContent();
        return;
      }

      const results = $("#topic-search-results");
      if (!results.hidden && !target.closest(".search-wrap")) results.hidden = true;
    });

    $("#tab-material").addEventListener("click", () => {
      activeTab = "material";
      renderDrawerContent();
    });
    $("#tab-quiz").addEventListener("click", () => {
      activeTab = "quiz";
      renderDrawerContent();
    });
    $$(".drawer-status-btn[data-drawer-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (activeTopicId) setStatus(activeTopicId, btn.dataset.drawerStatus);
      });
    });
    $("#drawer-prev-btn").addEventListener("click", () => step(-1));
    $("#drawer-next-btn").addEventListener("click", () => step(1));
    $("#drawer-close-btn").addEventListener("click", closeDrawer);
    $("#drawer-backdrop").addEventListener("click", closeDrawer);

    document.addEventListener("keydown", (event) => {
      const results = $("#topic-search-results");
      if (event.key === "Escape") {
        if (!results.hidden) results.hidden = true;
        else if (activeTopicId) closeDrawer();
        return;
      }
      if (!activeTopicId || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
      if (event.key === "ArrowLeft") step(-1);
      else if (event.key === "ArrowRight") step(1);
    });

    $$(".block-btn[data-block-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.blockFilter || "all";
        $$(".block-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        $$(".rama-row, .unit-heading-row").forEach((row) => {
          row.classList.toggle("is-dimmed", filter !== "all" && row.dataset.unitId !== filter);
        });
        if (filter !== "all") {
          const first = document.getElementById(filter);
          if (first) first.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    const searchInput = $("#topic-search-input");
    searchInput.addEventListener("input", (e) => updateSearch(e.target.value));
    $("#topic-search-results").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-search-topic]");
      if (!btn) return;
      const id = btn.dataset.searchTopic;
      $("#topic-search-results").hidden = true;
      searchInput.value = "";
      const node = document.querySelector(`.node-wrapper[data-topic-id="${CSS.escape(id)}"]`);
      if (node) node.scrollIntoView({ behavior: "smooth", block: "center" });
      openTopic(id, "material");
    });

    $("#reset-progress-btn").addEventListener("click", () => {
      if (!Object.keys(progress).length) return;
      if (window.confirm("¿Querés reiniciar todo el progreso guardado en este navegador?")) {
        progress = {};
        saveProgress();
        syncAllUI();
      }
    });

    // Flip the quick-status popover below the node when it would hide under the sticky topbar.
    $$(".node-wrapper[data-topic-id]").forEach((wrapper) => {
      const place = () => wrapper.classList.toggle("popover-below", wrapper.getBoundingClientRect().top < 115);
      wrapper.addEventListener("mouseenter", place);
      wrapper.addEventListener("focusin", place);
    });

    if ("ResizeObserver" in window) new ResizeObserver(drawConnectors).observe($("#roadmap-canvas"));
    window.addEventListener("resize", drawConnectors);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawConnectors);
  }

  function openFromHash() {
    const hash = location.hash;
    if (!hash.startsWith("#tema=")) return;
    const id = decodeURIComponent(hash.slice("#tema=".length));
    if (byId.has(id)) openTopic(id, "material");
  }

  function init() {
    renderHeader();
    renderCanvas();
    renderMath($("#roadmap-canvas"));
    bindEvents();
    syncAllUI();
    drawConnectors();
    openFromHash();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
