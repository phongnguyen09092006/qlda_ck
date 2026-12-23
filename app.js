/* Ôn Thi QLDA — Static SPA (ES6 Vanilla JS, Mobile-First, GitHub Pages ready) */
(function () {
  "use strict";

  const STORAGE_KEYS = {
    theme: "qlda_theme",
    theory: "qlda_theory_progress_v1",
    exercise: "qlda_exercise_progress_v1",
    examActive: "qlda_exam_active_v1",
    examHistory: "qlda_exam_history_v1",
  };

  const ICONS = {
    search: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>',
    shuffle: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"></path><path d="m18 2 4 4-4 4"></path><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"></path><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"></path><path d="m18 14 4 4-4 4"></path></svg>',
    bookmark: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>',
    bookmarkFilled: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>',
    prev: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>',
    next: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>',
    back: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>',
    reset: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>',
    formula: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 4H6l6 8-6 8h12"></path></svg>',
    book: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>',
    grid: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>',
    clock: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>',
    flag: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line></svg>',
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      // Bỏ qua lỗi đầy bộ nhớ trình duyệt
    }
  }

  const state = {
    data: null,
    activeTab: "theory",
    theoryMap: {},
    exerciseMap: {},
    formulaMap: {},

    // Progress stored in localStorage
    theoryProg: loadJson(STORAGE_KEYS.theory, { answers: {}, bookmarks: [] }),
    exProg: loadJson(STORAGE_KEYS.exercise, { answers: {}, bookmarks: [] }),
    examActive: loadJson(STORAGE_KEYS.examActive, null),
    examHistory: loadJson(STORAGE_KEYS.examHistory, []),

    // Tab 1 UI state
    tChapter: "ALL",
    tStatus: "ALL",
    tSearch: "",
    tOrder: [],
    tIndex: 0,

    // Tab 2 UI state
    eSelectedCode: null,
    eSubTab: "practice",
    eIndex: 0,

    // Tab 3 UI state
    examDurationMin: 60,
    examView: "setup", // setup | run | result
    examResult: null,
    examReviewFilter: "ALL",
    examTimerId: null,

    // Tab 4 UI state
    fSearch: "",
  };

  const els = {
    loading: document.getElementById("loading-state"),
    subtitle: document.getElementById("header-subtitle"),
    themeToggle: document.getElementById("theme-toggle"),
    panels: {
      theory: document.getElementById("panel-theory"),
      exercise: document.getElementById("panel-exercise"),
      exam: document.getElementById("panel-exam"),
      formula: document.getElementById("panel-formula"),
    },
    navItems: Array.from(document.querySelectorAll(".nav-item")),
    sheetBackdrop: document.getElementById("sheet-backdrop"),
    sheetTitle: document.getElementById("sheet-title"),
    sheetBody: document.getElementById("sheet-body"),
    sheetFooter: document.getElementById("sheet-footer"),
    sheetClose: document.getElementById("sheet-close"),
    toast: document.getElementById("toast"),
  };

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2200);
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderMath(container, retries = 10) {
    if (!container) return;
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false },
          ],
          throwOnError: false,
          strict: false,
        });
      } catch (e) {
        // Không làm crash UI nếu 1 biểu thức lẻ lỗi
      }
      return;
    }
    if (retries > 0) {
      setTimeout(() => renderMath(container, retries - 1), 150);
    }
  }

  function shuffleArray(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  /* ---------- Bottom Sheet / Modal ---------- */
  function openSheet(title, bodyHtml, footerButtons = []) {
    els.sheetTitle.textContent = title;
    els.sheetBody.innerHTML = bodyHtml;
    els.sheetFooter.innerHTML = "";
    if (footerButtons.length > 0) {
      els.sheetFooter.hidden = false;
      footerButtons.forEach((cfg) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `btn ${cfg.cls || ""}`;
        btn.textContent = cfg.label;
        btn.addEventListener("click", () => {
          if (cfg.onClick) cfg.onClick();
        });
        els.sheetFooter.appendChild(btn);
      });
    } else {
      els.sheetFooter.hidden = true;
    }
    els.sheetBackdrop.hidden = false;
    renderMath(els.sheetBody);
  }

  function closeSheet() {
    els.sheetBackdrop.hidden = true;
    els.sheetBody.innerHTML = "";
    els.sheetFooter.innerHTML = "";
  }

  /* ---------- Theme ---------- */
  els.themeToggle.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "light";
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, next);
    } catch (e) {}
  });

  els.sheetClose.addEventListener("click", closeSheet);
  els.sheetBackdrop.addEventListener("click", (e) => {
    if (e.target === els.sheetBackdrop) closeSheet();
  });

  /* ---------- Navigation ---------- */
  function switchTab(tab) {
    state.activeTab = tab;
    els.navItems.forEach((btn) => {
      const isActive = btn.dataset.tab === tab;
      btn.classList.toggle("active", isActive);
      if (isActive) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
    Object.entries(els.panels).forEach(([k, el]) => {
      el.hidden = k !== tab;
    });
    window.scrollTo({ top: 0, behavior: "instant" });
    if (tab === "theory") renderTheoryTab();
    else if (tab === "exercise") renderExerciseTab();
    else if (tab === "exam") renderExamTab();
    else if (tab === "formula") renderFormulaTab();
  }

  els.navItems.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  /* ---------- TAB 1: LÝ THUYẾT ---------- */
  function getFilteredTheoryIds() {
    const q = state.tSearch.trim().toLowerCase();
    const bmSet = new Set(state.theoryProg.bookmarks);
    const base = state.tOrder.length ? state.tOrder : state.data.theory.map((x) => x.id);
    return base.filter((id) => {
      const item = state.theoryMap[id];
      if (!item) return false;
      if (state.tChapter !== "ALL" && item.chapter !== state.tChapter) return false;
      const ans = state.theoryProg.answers[id];
      if (state.tStatus === "UNANSWERED" && ans) return false;
      if (state.tStatus === "WRONG" && (!ans || ans === item.answer)) return false;
      if (state.tStatus === "BOOKMARK" && !bmSet.has(id)) return false;
      if (q && !item.searchText.includes(q)) return false;
      return true;
    });
  }

  function renderTheoryTab() {
    const panel = els.panels.theory;
    const all = state.data.theory;
    const ansObj = state.theoryProg.answers;
    const bmSet = new Set(state.theoryProg.bookmarks);

    let doneCnt = 0;
    let okCnt = 0;
    let badCnt = 0;
    all.forEach((q) => {
      const a = ansObj[q.id];
      if (a) {
        doneCnt++;
        if (a === q.answer) okCnt++;
        else badCnt++;
      }
    });

    const filtered = getFilteredTheoryIds();
    if (state.tIndex >= filtered.length) state.tIndex = Math.max(0, filtered.length - 1);
    const curId = filtered[state.tIndex];
    const curQ = curId ? state.theoryMap[curId] : null;

    const chChips = [
      { code: "ALL", label: "Tất cả" },
      ...state.data.chapters.map((c) => ({ code: c.code, label: `Ch.${c.code} (${c.count})` })),
    ];
    const statusChips = [
      { code: "ALL", label: "Tất cả" },
      { code: "UNANSWERED", label: "Chưa làm" },
      { code: "WRONG", label: `Làm sai (${badCnt})` },
      { code: "BOOKMARK", label: `Đánh dấu (${bmSet.size})` },
    ];

    let cardHtml = `<div class="empty-state"><p>Không có câu hỏi nào khớp bộ lọc hiện tại.</p></div>`;
    if (curQ) {
      const picked = ansObj[curQ.id];
      const isBm = bmSet.has(curQ.id);
      const optsHtml = ["A", "B", "C", "D"]
        .map((k) => {
          let cls = "option-btn";
          if (picked) {
            if (k === curQ.answer) cls += " correct";
            else if (k === picked && picked !== curQ.answer) cls += " wrong";
          }
          return `<button type="button" class="${cls}" data-t-opt="${k}" ${picked ? "disabled" : ""}>
            <span class="option-key">${k}</span>
            <span class="option-text">${curQ.options[k]}</span>
          </button>`;
        })
        .join("");

      const explHtml = picked
        ? `<div class="explain-box ${picked === curQ.answer ? "is-correct" : "is-wrong"}">
            <div class="explain-head">
              <span>${picked === curQ.answer ? "Chính xác" : `Chưa đúng — Đáp án đúng: ${curQ.answer}`}</span>
              <button type="button" class="btn btn-sm" id="t-retry-btn">${ICONS.reset}<span>Làm lại</span></button>
            </div>
            <div class="explain-body">${curQ.explanationHtml}</div>
            <div class="explain-src">Nguồn: ${escapeHtml(curQ.source)}</div>
          </div>`
        : "";

      cardHtml = `
        <article class="card">
          <div class="q-meta">
            <div class="q-meta-left">
              <span class="q-id">${escapeHtml(curQ.id)}</span>
              <span class="badge">Ch.${escapeHtml(curQ.chapter)}</span>
            </div>
            <span class="q-counter">${state.tIndex + 1} / ${filtered.length}</span>
          </div>
          <div class="q-prompt">${curQ.promptHtml}</div>
          <div class="options-list">${optsHtml}</div>
          ${explHtml}
          <div class="q-nav-row">
            <button type="button" class="btn" id="t-prev" ${state.tIndex <= 0 ? "disabled" : ""}>${ICONS.prev}<span>Trước</span></button>
            <button type="button" class="action-icon-btn ${isBm ? "bookmarked" : ""}" id="t-bm" aria-label="Đánh dấu câu hỏi">
              ${isBm ? ICONS.bookmarkFilled : ICONS.bookmark}
              <span>${isBm ? "Đã lưu" : "Lưu"}</span>
            </button>
            <button type="button" class="btn btn-primary" id="t-next" ${state.tIndex >= filtered.length - 1 ? "disabled" : ""}><span>Sau</span>${ICONS.next}</button>
          </div>
        </article>`;
    }

    panel.innerHTML = `
      <div class="stats-row">
        <div class="stat-pill"><span class="stat-val">${doneCnt}/${all.length}</span><span class="stat-lbl">Đã làm</span></div>
        <div class="stat-pill"><span class="stat-val ok">${okCnt}</span><span class="stat-lbl">Đúng</span></div>
        <div class="stat-pill"><span class="stat-val bad">${badCnt}</span><span class="stat-lbl">Sai</span></div>
        <div class="stat-pill"><span class="stat-val mark">${bmSet.size}</span><span class="stat-lbl">Đánh dấu</span></div>
      </div>
      <div class="toolbar">
        <div class="search-row">
          <div class="search-wrap">
            ${ICONS.search}
            <input type="search" class="search-input" id="t-search" placeholder="Tìm nhanh lý thuyết..." value="${escapeHtml(state.tSearch)}">
          </div>
          <button type="button" class="icon-btn" id="t-shuffle" aria-label="Xáo trộn thứ tự">${ICONS.shuffle}</button>
          <button type="button" class="icon-btn" id="t-reset" aria-label="Đặt lại tiến độ">${ICONS.reset}</button>
        </div>
        <div class="chips-scroll">
          ${chChips.map((c) => `<button type="button" class="chip ${state.tChapter === c.code ? "active" : ""}" data-t-ch="${c.code}">${escapeHtml(c.label)}</button>`).join("")}
        </div>
        <div class="chips-scroll">
          ${statusChips.map((c) => `<button type="button" class="chip ${state.tStatus === c.code ? "active" : ""}" data-t-st="${c.code}">${escapeHtml(c.label)}</button>`).join("")}
        </div>
      </div>
      ${cardHtml}`;

    // Bind events
    const searchEl = document.getElementById("t-search");
    searchEl.addEventListener("input", (e) => {
      state.tSearch = e.target.value;
      state.tIndex = 0;
      const pos = e.target.selectionStart;
      renderTheoryTab();
      const nf = document.getElementById("t-search");
      nf.focus();
      nf.setSelectionRange(pos, pos);
    });

    document.getElementById("t-shuffle").addEventListener("click", () => {
      state.tOrder = shuffleArray(state.data.theory.map((x) => x.id));
      state.tIndex = 0;
      showToast("Đã xáo trộn thứ tự câu hỏi");
      renderTheoryTab();
    });

    document.getElementById("t-reset").addEventListener("click", () => {
      openSheet(
        "Đặt lại tiến độ Lý thuyết?",
        "<p>Toàn bộ lịch sử đúng/sai và đánh dấu của 304 câu lý thuyết sẽ được xóa sạch.</p>",
        [
          { label: "Hủy", onClick: closeSheet },
          {
            label: "Xóa tiến độ",
            cls: "btn-danger",
            onClick: () => {
              state.theoryProg = { answers: {}, bookmarks: [] };
              saveJson(STORAGE_KEYS.theory, state.theoryProg);
              state.tIndex = 0;
              closeSheet();
              showToast("Đã đặt lại tiến độ Lý thuyết");
              renderTheoryTab();
            },
          },
        ]
      );
    });

    panel.querySelectorAll("[data-t-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tChapter = btn.dataset.tCh;
        state.tIndex = 0;
        renderTheoryTab();
      });
    });

    panel.querySelectorAll("[data-t-st]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tStatus = btn.dataset.tSt;
        state.tIndex = 0;
        renderTheoryTab();
      });
    });

    if (curQ) {
      panel.querySelectorAll("[data-t-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.theoryProg.answers[curQ.id] = btn.dataset.tOpt;
          saveJson(STORAGE_KEYS.theory, state.theoryProg);
          renderTheoryTab();
        });
      });

      const retryBtn = document.getElementById("t-retry-btn");
      if (retryBtn) {
        retryBtn.addEventListener("click", () => {
          delete state.theoryProg.answers[curQ.id];
          saveJson(STORAGE_KEYS.theory, state.theoryProg);
          renderTheoryTab();
        });
      }

      document.getElementById("t-prev").addEventListener("click", () => {
        if (state.tIndex > 0) {
          state.tIndex--;
          renderTheoryTab();
        }
      });

      document.getElementById("t-next").addEventListener("click", () => {
        if (state.tIndex < filtered.length - 1) {
          state.tIndex++;
          renderTheoryTab();
        }
      });

      document.getElementById("t-bm").addEventListener("click", () => {
        const idx = state.theoryProg.bookmarks.indexOf(curQ.id);
        if (idx >= 0) state.theoryProg.bookmarks.splice(idx, 1);
        else state.theoryProg.bookmarks.push(curQ.id);
        saveJson(STORAGE_KEYS.theory, state.theoryProg);
        renderTheoryTab();
      });
    }

    renderMath(panel);
  }

  /* ---------- TAB 2: BÀI TẬP ---------- */
  function openFormulaSheet(code) {
    const f = state.formulaMap[code];
    if (!f) return;
    const itemsHtml = f.items
      .map(
        (it) => `<div class="formula-item">
          <div class="formula-item-head">
            <span>${it.index}. ${it.name}</span>
            <span class="q-counter">${escapeHtml(it.source)}</span>
          </div>
          ${it.latexHtml}
        </div>`
      )
      .join("");
    const html = `${itemsHtml}${f.variablesTableHtml || ""}${f.ruleHtml ? `<div class="formula-rule">${f.ruleHtml}</div>` : ""}`;
    openSheet(`Công thức ${f.code} — ${f.title.replace(/<[^>]+>/g, "")}`, html);
  }

  function openExamplesSheet(typeObj) {
    const html = typeObj.examples
      .map(
        (ex) => `<div class="example-card">
          <h4 class="example-title">Bài mẫu ${ex.index}: ${ex.title}</h4>
          <div class="example-body">${ex.bodyHtml}</div>
        </div>`
      )
      .join("");
    openSheet(`Bài giải mẫu tham chiếu (${typeObj.code})`, html);
  }

  function renderExerciseTab() {
    const panel = els.panels.exercise;

    if (!state.eSelectedCode) {
      const cardsHtml = state.data.exerciseTypes
        .map((t) => {
          const total = t.questions.length;
          const done = t.questions.filter((q) => Boolean(state.exProg.answers[q.id])).length;
          const pct = total ? Math.round((done * 100) / total) : 0;
          return `<button type="button" class="type-card" data-open-type="${t.code}">
            <div class="type-card-top">
              <span class="badge">${t.code} · ${escapeHtml(t.chapter)}</span>
              ${t.hasFormula ? `<span class="badge badge-accent">Có công thức</span>` : ""}
            </div>
            <div class="type-card-title">${t.title}</div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <div class="type-card-meta">
              <span>${t.examples.length} bài mẫu · ${total} câu</span>
              <span><strong>${done}/${total}</strong> đã làm</span>
            </div>
          </button>`;
        })
        .join("");

      panel.innerHTML = `<div class="type-grid">${cardsHtml}</div>`;
      panel.querySelectorAll("[data-open-type]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.eSelectedCode = btn.dataset.openType;
          state.eSubTab = "practice";
          state.eIndex = 0;
          renderExerciseTab();
          window.scrollTo({ top: 0, behavior: "instant" });
        });
      });
      renderMath(panel);
      return;
    }

    const typeObj = state.data.exerciseTypes.find((t) => t.code === state.eSelectedCode);
    if (!typeObj) {
      state.eSelectedCode = null;
      return renderExerciseTab();
    }

    let contentHtml = "";
    if (state.eSubTab === "examples") {
      contentHtml = typeObj.examples
        .map(
          (ex) => `<article class="example-card">
            <h4 class="example-title">Bài mẫu ${ex.index}: ${ex.title}</h4>
            <div class="example-body">${ex.bodyHtml}</div>
          </article>`
        )
        .join("");
    } else {
      const qs = typeObj.questions;
      if (state.eIndex >= qs.length) state.eIndex = Math.max(0, qs.length - 1);
      const curQ = qs[state.eIndex];
      const picked = state.exProg.answers[curQ.id];
      const isBm = state.exProg.bookmarks.includes(curQ.id);

      const refButtons = [];
      if (typeObj.hasFormula) {
        refButtons.push(`<button type="button" class="btn btn-sm btn-accent" id="e-open-formula">${ICONS.formula}<span>Công thức ${typeObj.code}</span></button>`);
      }
      if (!curQ.standalone) {
        refButtons.push(`<button type="button" class="btn btn-sm" id="e-open-examples">${ICONS.book}<span>Xem Bài mẫu tham chiếu</span></button>`);
      }

      const optsHtml = ["A", "B", "C", "D"]
        .map((k) => {
          let cls = "option-btn";
          if (picked) {
            if (k === curQ.answer) cls += " correct";
            else if (k === picked && picked !== curQ.answer) cls += " wrong";
          }
          return `<button type="button" class="${cls}" data-e-opt="${k}" ${picked ? "disabled" : ""}>
            <span class="option-key">${k}</span>
            <span class="option-text">${curQ.options[k]}</span>
          </button>`;
        })
        .join("");

      const explHtml = picked
        ? `<div class="explain-box ${picked === curQ.answer ? "is-correct" : "is-wrong"}">
            <div class="explain-head">
              <span>${picked === curQ.answer ? "Chính xác" : `Chưa đúng — Đáp án đúng: ${curQ.answer}`}</span>
              <button type="button" class="btn btn-sm" id="e-retry-btn">${ICONS.reset}<span>Làm lại</span></button>
            </div>
            <div class="explain-body">${curQ.explanationHtml}</div>
            <div class="explain-src">Nguồn: ${escapeHtml(curQ.source)}</div>
          </div>`
        : "";

      contentHtml = `
        <article class="card">
          <div class="q-meta">
            <div class="q-meta-left">
              <span class="q-id">${escapeHtml(curQ.id)}</span>
              ${!curQ.standalone ? `<span class="badge badge-warn">Tham chiếu</span>` : ""}
            </div>
            <span class="q-counter">${state.eIndex + 1} / ${qs.length}</span>
          </div>
          ${refButtons.length ? `<div class="q-ref-bar">${refButtons.join("")}</div>` : ""}
          <div class="q-prompt">${curQ.promptHtml}</div>
          <div class="options-list">${optsHtml}</div>
          ${explHtml}
          <div class="q-nav-row">
            <button type="button" class="btn" id="e-prev" ${state.eIndex <= 0 ? "disabled" : ""}>${ICONS.prev}<span>Trước</span></button>
            <button type="button" class="action-icon-btn ${isBm ? "bookmarked" : ""}" id="e-bm" aria-label="Đánh dấu câu hỏi">
              ${isBm ? ICONS.bookmarkFilled : ICONS.bookmark}
              <span>${isBm ? "Đã lưu" : "Lưu"}</span>
            </button>
            <button type="button" class="btn btn-primary" id="e-next" ${state.eIndex >= qs.length - 1 ? "disabled" : ""}><span>Sau</span>${ICONS.next}</button>
          </div>
        </article>`;
    }

    panel.innerHTML = `
      <div class="sub-header">
        <button type="button" class="icon-btn" id="e-back" aria-label="Quay lại danh sách 16 dạng">${ICONS.back}</button>
        <div class="sub-header-info">
          <h2 class="sub-header-title">${typeObj.code} — ${typeObj.title}</h2>
          <span class="sub-header-sub">${escapeHtml(typeObj.chapter)}</span>
        </div>
        ${typeObj.hasFormula ? `<button type="button" class="btn btn-sm btn-accent" id="e-head-formula">${ICONS.formula}<span>CT</span></button>` : ""}
      </div>
      <div class="segmented">
        <button type="button" class="seg-btn ${state.eSubTab === "examples" ? "active" : ""}" data-e-tab="examples">Bài giải mẫu (${typeObj.examples.length})</button>
        <button type="button" class="seg-btn ${state.eSubTab === "practice" ? "active" : ""}" data-e-tab="practice">Luyện trắc nghiệm (${typeObj.questions.length})</button>
      </div>
      ${contentHtml}`;

    document.getElementById("e-back").addEventListener("click", () => {
      state.eSelectedCode = null;
      renderExerciseTab();
    });

    const headF = document.getElementById("e-head-formula");
    if (headF) headF.addEventListener("click", () => openFormulaSheet(typeObj.code));

    panel.querySelectorAll("[data-e-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.eSubTab = btn.dataset.eTab;
        renderExerciseTab();
      });
    });

    if (state.eSubTab === "practice") {
      const curQ = typeObj.questions[state.eIndex];
      const fBtn = document.getElementById("e-open-formula");
      if (fBtn) fBtn.addEventListener("click", () => openFormulaSheet(typeObj.code));
      const exBtn = document.getElementById("e-open-examples");
      if (exBtn) exBtn.addEventListener("click", () => openExamplesSheet(typeObj));

      panel.querySelectorAll("[data-e-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.exProg.answers[curQ.id] = btn.dataset.eOpt;
          saveJson(STORAGE_KEYS.exercise, state.exProg);
          renderExerciseTab();
        });
      });

      const retryBtn = document.getElementById("e-retry-btn");
      if (retryBtn) {
        retryBtn.addEventListener("click", () => {
          delete state.exProg.answers[curQ.id];
          saveJson(STORAGE_KEYS.exercise, state.exProg);
          renderExerciseTab();
        });
      }

      document.getElementById("e-prev").addEventListener("click", () => {
        if (state.eIndex > 0) {
          state.eIndex--;
          renderExerciseTab();
        }
      });

      document.getElementById("e-next").addEventListener("click", () => {
        if (state.eIndex < typeObj.questions.length - 1) {
          state.eIndex++;
          renderExerciseTab();
        }
      });

      document.getElementById("e-bm").addEventListener("click", () => {
        const idx = state.exProg.bookmarks.indexOf(curQ.id);
        if (idx >= 0) state.exProg.bookmarks.splice(idx, 1);
        else state.exProg.bookmarks.push(curQ.id);
        saveJson(STORAGE_KEYS.exercise, state.exProg);
        renderExerciseTab();
      });
    }

    renderMath(panel);
  }

  /* ---------- TAB 3: ĐỀ THI 50 CÂU (20 LT + 30 BT) ---------- */
  function stopExamTimer() {
    if (state.examTimerId) {
      clearInterval(state.examTimerId);
      state.examTimerId = null;
    }
  }

  function startExamTimer() {
    stopExamTimer();
    const ex = state.examActive;
    if (!ex || !ex.endTime) return;
    const tick = () => {
      const rem = Math.max(0, Math.floor((ex.endTime - Date.now()) / 1000));
      const el = document.getElementById("exam-timer-val");
      if (el) {
        el.textContent = formatDuration(rem);
        el.parentElement.classList.toggle("urgent", rem <= 300);
      }
      if (rem <= 0) {
        stopExamTimer();
        showToast("Hết giờ làm bài! Hệ thống tự động nộp bài.");
        finalizeExam();
      }
    };
    tick();
    state.examTimerId = setInterval(tick, 1000);
  }

  function createNewExam(durationMin) {
    const ltPool = shuffleArray(state.data.theory.map((q) => q.id)).slice(0, 20);
    const btPool = shuffleArray(
      state.data.exerciseTypes
        .flatMap((t) => t.questions)
        .filter((q) => q.standalone)
        .map((q) => q.id)
    ).slice(0, 30);

    const items = [
      ...ltPool.map((id) => ({ id, kind: "theory" })),
      ...btPool.map((id) => ({ id, kind: "exercise" })),
    ];

    const now = Date.now();
    state.examActive = {
      items,
      answers: {},
      flags: [],
      index: 0,
      durationMin,
      startedAt: now,
      endTime: durationMin > 0 ? now + durationMin * 60 * 1000 : null,
    };
    saveJson(STORAGE_KEYS.examActive, state.examActive);
    state.examView = "run";
    renderExamTab();
  }

  function getExamQuestion(entry) {
    return entry.kind === "theory" ? state.theoryMap[entry.id] : state.exerciseMap[entry.id];
  }

  function finalizeExam() {
    stopExamTimer();
    const ex = state.examActive;
    if (!ex) return;

    let ltCorrect = 0;
    let btCorrect = 0;
    const details = ex.items.map((entry, idx) => {
      const q = getExamQuestion(entry);
      const picked = ex.answers[entry.id] || null;
      const isOk = picked === q.answer;
      if (entry.kind === "theory") {
        if (isOk) ltCorrect++;
        else if (picked) state.theoryProg.answers[entry.id] = picked;
        else state.theoryProg.answers[entry.id] = "NONE";
      } else {
        if (isOk) btCorrect++;
        else if (picked) state.exProg.answers[entry.id] = picked;
        else state.exProg.answers[entry.id] = "NONE";
      }
      return { num: idx + 1, id: entry.id, kind: entry.kind, picked, answer: q.answer, isOk };
    });

    // Lưu câu sai để ôn lại ở Tab 1 & 2 (bỏ qua giá trị NONE để vẫn lọc "Làm sai" gọn)
    saveJson(STORAGE_KEYS.theory, state.theoryProg);
    saveJson(STORAGE_KEYS.exercise, state.exProg);

    const totalCorrect = ltCorrect + btCorrect;
    const score10 = Math.round((totalCorrect * 100) / 50) / 10;
    const elapsedSec = Math.max(1, Math.floor((Date.now() - ex.startedAt) / 1000));

    const record = {
      at: new Date().toLocaleString("vi-VN"),
      score10,
      ltCorrect,
      btCorrect,
      totalCorrect,
      elapsedSec,
      durationMin: ex.durationMin,
    };
    state.examHistory.unshift(record);
    state.examHistory = state.examHistory.slice(0, 20);
    saveJson(STORAGE_KEYS.examHistory, state.examHistory);

    state.examResult = { ...record, details };
    state.examActive = null;
    localStorage.removeItem(STORAGE_KEYS.examActive);
    state.examReviewFilter = "ALL";
    state.examView = "result";
    renderExamTab();
  }

  function openExamGridSheet() {
    const ex = state.examActive;
    if (!ex) return;
    const flagSet = new Set(ex.flags);
    const renderCells = (start, end) =>
      ex.items
        .slice(start, end)
        .map((entry, offset) => {
          const idx = start + offset;
          let cls = "num-cell";
          if (flagSet.has(entry.id)) cls += " flagged";
          else if (ex.answers[entry.id]) cls += " answered";
          if (idx === ex.index) cls += " current";
          return `<button type="button" class="${cls}" data-jump="${idx}">${idx + 1}</button>`;
        })
        .join("");

    const html = `
      <div class="exam-grid-section-title">Phần 1: Lý thuyết (Câu 1 – 20)</div>
      <div class="exam-num-grid">${renderCells(0, 20)}</div>
      <div class="exam-grid-section-title">Phần 2: Bài tập (Câu 21 – 50)</div>
      <div class="exam-num-grid">${renderCells(20, 50)}</div>`;

    openSheet("Bảng câu hỏi (1 – 50)", html, [
      { label: "Đóng", onClick: closeSheet },
      {
        label: "Nộp bài",
        cls: "btn-primary",
        onClick: () => {
          closeSheet();
          confirmSubmitExam();
        },
      },
    ]);

    els.sheetBody.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ex.index = Number(btn.dataset.jump);
        saveJson(STORAGE_KEYS.examActive, ex);
        closeSheet();
        renderExamTab();
      });
    });
  }

  function confirmSubmitExam() {
    const ex = state.examActive;
    if (!ex) return;
    const answered = Object.keys(ex.answers).length;
    const left = ex.items.length - answered;
    const msg =
      left > 0
        ? `<p>Bạn đã làm <strong>${answered}/50</strong> câu. Còn <strong>${left}</strong> câu chưa chọn đáp án. Bạn vẫn muốn nộp bài?</p>`
        : `<p>Bạn đã hoàn thành đủ <strong>50/50</strong> câu. Xác nhận nộp bài để chấm điểm?</p>`;
    openSheet("Xác nhận nộp bài", msg, [
      { label: "Làm tiếp", onClick: closeSheet },
      {
        label: "Nộp bài ngay",
        cls: "btn-primary",
        onClick: () => {
          closeSheet();
          finalizeExam();
        },
      },
    ]);
  }

  function renderExamTab() {
    const panel = els.panels.exam;
    stopExamTimer();

    if (state.examView === "run" && state.examActive) {
      const ex = state.examActive;
      const entry = ex.items[ex.index];
      const q = getExamQuestion(entry);
      const picked = ex.answers[entry.id] || null;
      const isFlag = ex.flags.includes(entry.id);
      const answeredCount = Object.keys(ex.answers).length;
      const partLabel = entry.kind === "theory" ? "Phần 1 · Lý thuyết" : `Phần 2 · Bài tập (${q.typeCode})`;

      const optsHtml = ["A", "B", "C", "D"]
        .map((k) => {
          const cls = `option-btn${picked === k ? " selected" : ""}`;
          return `<button type="button" class="${cls}" data-ex-opt="${k}">
            <span class="option-key">${k}</span>
            <span class="option-text">${q.options[k]}</span>
          </button>`;
        })
        .join("");

      const remSec = ex.endTime ? Math.max(0, Math.floor((ex.endTime - Date.now()) / 1000)) : null;

      panel.innerHTML = `
        <div class="exam-sticky-bar">
          <div class="exam-timer ${remSec !== null && remSec <= 300 ? "urgent" : ""}">
            ${ICONS.clock}
            <span id="exam-timer-val">${remSec !== null ? formatDuration(remSec) : "Không giới hạn"}</span>
          </div>
          <button type="button" class="btn btn-sm" id="ex-open-grid">${ICONS.grid}<span>${answeredCount}/50</span></button>
          <button type="button" class="btn btn-sm btn-primary" id="ex-submit">Nộp bài</button>
        </div>
        <article class="card">
          <div class="q-meta">
            <div class="q-meta-left">
              <span class="q-id">Câu ${ex.index + 1}/50</span>
              <span class="badge ${entry.kind === "theory" ? "" : "badge-accent"}">${escapeHtml(partLabel)}</span>
            </div>
            <span class="q-counter">${escapeHtml(q.id)}</span>
          </div>
          <div class="q-prompt">${q.promptHtml}</div>
          <div class="options-list">${optsHtml}</div>
          <div class="q-nav-row">
            <button type="button" class="btn" id="ex-prev" ${ex.index <= 0 ? "disabled" : ""}>${ICONS.prev}<span>Trước</span></button>
            <button type="button" class="action-icon-btn ${isFlag ? "bookmarked" : ""}" id="ex-flag">
              ${ICONS.flag}<span>${isFlag ? "Đã cờ" : "Xem lại"}</span>
            </button>
            <button type="button" class="btn btn-primary" id="ex-next" ${ex.index >= ex.items.length - 1 ? "disabled" : ""}><span>Sau</span>${ICONS.next}</button>
          </div>
        </article>`;

      document.getElementById("ex-open-grid").addEventListener("click", openExamGridSheet);
      document.getElementById("ex-submit").addEventListener("click", confirmSubmitExam);
      panel.querySelectorAll("[data-ex-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ex.answers[entry.id] = btn.dataset.exOpt;
          saveJson(STORAGE_KEYS.examActive, ex);
          renderExamTab();
        });
      });
      document.getElementById("ex-prev").addEventListener("click", () => {
        if (ex.index > 0) {
          ex.index--;
          saveJson(STORAGE_KEYS.examActive, ex);
          renderExamTab();
        }
      });
      document.getElementById("ex-next").addEventListener("click", () => {
        if (ex.index < ex.items.length - 1) {
          ex.index++;
          saveJson(STORAGE_KEYS.examActive, ex);
          renderExamTab();
        }
      });
      document.getElementById("ex-flag").addEventListener("click", () => {
        const i = ex.flags.indexOf(entry.id);
        if (i >= 0) ex.flags.splice(i, 1);
        else ex.flags.push(entry.id);
        saveJson(STORAGE_KEYS.examActive, ex);
        renderExamTab();
      });

      startExamTimer();
      renderMath(panel);
      return;
    }

    if (state.examView === "result" && state.examResult) {
      const r = state.examResult;
      const filtered = r.details.filter((d) => {
        if (state.examReviewFilter === "WRONG") return !d.isOk;
        if (state.examReviewFilter === "THEORY") return d.kind === "theory";
        if (state.examReviewFilter === "EXERCISE") return d.kind === "exercise";
        return true;
      });

      const reviewHtml = filtered
        .map((d) => {
          const q = d.kind === "theory" ? state.theoryMap[d.id] : state.exerciseMap[d.id];
          return `<article class="card">
            <div class="q-meta">
              <div class="q-meta-left">
                <span class="q-id">Câu ${d.num}</span>
                <span class="badge ${d.isOk ? "badge-ok" : "badge-bad"}">${d.isOk ? "Đúng" : "Sai"}</span>
                <span class="badge">${d.kind === "theory" ? "Lý thuyết" : `BT ${q.typeCode}`}</span>
              </div>
              <span class="q-counter">Bạn chọn: ${d.picked || "Trống"} · Đúng: ${d.answer}</span>
            </div>
            <div class="q-prompt">${q.promptHtml}</div>
            <div class="explain-box ${d.isOk ? "is-correct" : "is-wrong"}">
              <div class="explain-body">${q.explanationHtml}</div>
              <div class="explain-src">Nguồn: ${escapeHtml(q.source)}</div>
            </div>
          </article>`;
        })
        .join("");

      panel.innerHTML = `
        <div class="score-banner">
          <div class="q-counter">Điểm tổng kết (thang 10)</div>
          <div class="score-big">${r.score10.toFixed(1)}</div>
          <div class="score-breakdown">
            <div class="stat-pill"><span class="stat-val ok">${r.ltCorrect}/20</span><span class="stat-lbl">Lý thuyết</span></div>
            <div class="stat-pill"><span class="stat-val mark">${r.btCorrect}/30</span><span class="stat-lbl">Bài tập</span></div>
            <div class="stat-pill"><span class="stat-val">${formatDuration(r.elapsedSec)}</span><span class="stat-lbl">Thời gian</span></div>
          </div>
          <div style="margin-top:12px;">
            <button type="button" class="btn btn-primary btn-block" id="ex-new-after">Làm đề mới (50 câu)</button>
          </div>
        </div>
        <div class="chips-scroll" style="margin-bottom:10px;">
          ${[
            ["ALL", `Tất cả (${r.details.length})`],
            ["WRONG", `Chỉ câu sai (${r.details.filter((x) => !x.isOk).length})`],
            ["THEORY", "Lý thuyết (20)"],
            ["EXERCISE", "Bài tập (30)"],
          ]
            .map(([k, lbl]) => `<button type="button" class="chip ${state.examReviewFilter === k ? "active" : ""}" data-rv="${k}">${lbl}</button>`)
            .join("")}
        </div>
        ${reviewHtml || `<div class="empty-state"><p>Không có câu nào trong nhóm lọc này.</p></div>`}`;

      document.getElementById("ex-new-after").addEventListener("click", () => {
        state.examView = "setup";
        renderExamTab();
      });
      panel.querySelectorAll("[data-rv]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.examReviewFilter = btn.dataset.rv;
          renderExamTab();
        });
      });
      renderMath(panel);
      return;
    }

    // SETUP view
    const standaloneCnt = state.data.meta.standaloneExerciseCount;
    const historyHtml = state.examHistory.length
      ? `<div class="card">
          <h3 style="margin:0 0 8px 0;font-size:0.98rem;">Lịch sử các lần thi gần đây</h3>
          ${state.examHistory
            .map(
              (h) => `<div class="history-item">
                <div>
                  <strong>${h.score10.toFixed(1)} điểm</strong>
                  <span style="color:var(--muted);"> · LT ${h.ltCorrect}/20 · BT ${h.btCorrect}/30</span>
                </div>
                <span style="color:var(--muted);font-size:0.76rem;">${escapeHtml(h.at)}</span>
              </div>`
            )
            .join("")}
        </div>`
      : "";

    panel.innerHTML = `
      <div class="exam-hero">
        <h2>Đề Thi Thử Cuối Kỳ — 50 Câu</h2>
        <p>Mô phỏng cấu trúc chuẩn: bốc ngẫu nhiên 20 câu lý thuyết và 30 câu bài tập tự đủ dữ kiện.</p>
      </div>
      ${
        state.examActive
          ? `<div class="card" style="border-color:var(--accent);">
              <p style="margin:0 0 10px 0;"><strong>Bạn đang có bài thi làm dở</strong> (${Object.keys(state.examActive.answers).length}/50 câu đã trả lời).</p>
              <div style="display:flex;gap:8px;">
                <button type="button" class="btn btn-primary" style="flex:1;" id="ex-resume">Tiếp tục làm bài</button>
                <button type="button" class="btn btn-danger" id="ex-discard">Hủy</button>
              </div>
            </div>`
          : ""
      }
      <div class="card">
        <div class="exam-spec-grid">
          <div class="exam-spec"><strong>20 câu</strong><span>Lý thuyết (từ 304 câu)</span></div>
          <div class="exam-spec"><strong>30 câu</strong><span>Bài tập (từ ${standaloneCnt} câu đủ dữ kiện)</span></div>
        </div>
        <div style="font-size:0.86rem;font-weight:700;margin-top:8px;">Chọn thời gian làm bài</div>
        <div class="timer-choices">
          ${[
            [60, "60 phút"],
            [75, "75 phút"],
            [0, "Tắt giờ"],
          ]
            .map(([m, lbl]) => `<button type="button" class="btn btn-sm ${state.examDurationMin === m ? "btn-primary" : ""}" data-dur="${m}">${lbl}</button>`)
            .join("")}
        </div>
        <button type="button" class="btn btn-primary btn-block" id="ex-start">Bắt đầu làm đề 50 câu</button>
      </div>
      ${historyHtml}`;

    const resumeBtn = document.getElementById("ex-resume");
    if (resumeBtn) {
      resumeBtn.addEventListener("click", () => {
        state.examView = "run";
        renderExamTab();
      });
    }
    const discardBtn = document.getElementById("ex-discard");
    if (discardBtn) {
      discardBtn.addEventListener("click", () => {
        state.examActive = null;
        localStorage.removeItem(STORAGE_KEYS.examActive);
        renderExamTab();
      });
    }
    panel.querySelectorAll("[data-dur]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.examDurationMin = Number(btn.dataset.dur);
        renderExamTab();
      });
    });
    document.getElementById("ex-start").addEventListener("click", () => {
      createNewExam(state.examDurationMin);
    });
  }

  /* ---------- TAB 4: CÔNG THỨC ---------- */
  function renderFormulaTab() {
    const panel = els.panels.formula;
    const q = state.fSearch.trim().toLowerCase();
    const list = state.data.formulas.filter((f) => !q || f.searchText.includes(q));

    const chips = state.data.formulas
      .map((f) => `<button type="button" class="chip" data-f-jump="${f.code}">${f.code}</button>`)
      .join("");

    const cardsHtml = list
      .map(
        (f) => `<article class="formula-card" id="formula-${f.code}">
          <div class="formula-head">
            <h3>${f.code} — ${f.title}</h3>
            <span class="q-counter">${escapeHtml(f.source)}</span>
          </div>
          ${f.items
            .map(
              (it) => `<div class="formula-item">
                <div class="formula-item-head">
                  <span>${it.index}. ${it.name}</span>
                  <span class="q-counter">${escapeHtml(it.source)}</span>
                </div>
                ${it.latexHtml}
              </div>`
            )
            .join("")}
          ${f.variablesTableHtml || ""}
          ${f.ruleHtml ? `<div class="formula-rule">${f.ruleHtml}</div>` : ""}
        </article>`
      )
      .join("");

    panel.innerHTML = `
      <div class="toolbar">
        <div class="search-wrap">
          ${ICONS.search}
          <input type="search" class="search-input" id="f-search" placeholder="Tìm nhanh: EVM, CPI, PERT, AOA, FS, FMEA..." value="${escapeHtml(state.fSearch)}">
        </div>
        <div class="chips-scroll">${chips}</div>
      </div>
      ${cardsHtml || `<div class="empty-state"><p>Không tìm thấy công thức khớp từ khóa.</p></div>`}`;

    const sf = document.getElementById("f-search");
    sf.addEventListener("input", (e) => {
      state.fSearch = e.target.value;
      const pos = e.target.selectionStart;
      renderFormulaTab();
      const nf = document.getElementById("f-search");
      nf.focus();
      nf.setSelectionRange(pos, pos);
    });

    panel.querySelectorAll("[data-f-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(`formula-${btn.dataset.fJump}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    renderMath(panel);
  }

  /* ---------- INIT ---------- */
  async function init() {
    try {
      const res = await fetch("./data.json", { cache: "no-cache" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      state.data = data;

      data.theory.forEach((q) => {
        state.theoryMap[q.id] = q;
      });
      data.exerciseTypes.forEach((t) => {
        t.questions.forEach((q) => {
          state.exerciseMap[q.id] = q;
        });
      });
      data.formulas.forEach((f) => {
        state.formulaMap[f.code] = f;
      });
      state.tOrder = data.theory.map((q) => q.id);

      els.subtitle.textContent = `${data.meta.theoryCount} LT · ${data.meta.exerciseTypeCount} dạng BT · ${data.meta.formulaItemCount} CT`;
      els.loading.hidden = true;
      switchTab("theory");
    } catch (err) {
      els.loading.innerHTML = `<p style="color:var(--danger);font-weight:700;">Không tải được dữ liệu ./data.json</p><p>${escapeHtml(err.message)}</p>`;
    }
  }

  init();
})();
