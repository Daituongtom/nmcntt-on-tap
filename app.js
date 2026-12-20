(function () {
  "use strict";

  const CHAPTERS = window.NMCNTT_CHAPTERS || [];
  const SUMMARIES = window.NMCNTT_SUMMARIES || [];
  const QUESTIONS = window.NMCNTT_QUESTIONS || [];
  const CH11_RAW = window.NMCNTT_CH11_RAW || [];
  const ALL_QUESTIONS = [...QUESTIONS, ...CH11_RAW];
  const MAIN_CHAPTER_IDS = CHAPTERS.filter((c) => !c.isRawCh10Clone).map((c) => c.id);

  const STORAGE_KEYS = {
    theme: "nmcntt_theme_v1",
    studied: "nmcntt_studied_chapters_v1",
    wrongIds: "nmcntt_wrong_ids_v1",
    history: "nmcntt_history_v1",
    activeQuiz: "nmcntt_active_quiz_v1"
  };

  const LETTERS = ["A", "B", "C", "D"];

  const state = {
    activeTab: "study",
    studyMode: "chapter", // "chapter" | "handwritten" | "search"
    selectedChapterId: CHAPTERS[0] ? CHAPTERS[0].id : "ch1",
    searchQuery: "",

    studiedSet: new Set(loadJson(STORAGE_KEYS.studied, [])),
    wrongSet: new Set(loadJson(STORAGE_KEYS.wrongIds, [])),
    history: loadJson(STORAGE_KEYS.history, []),

    setup: {
      preset: "all", // all | exam45 | handwritten | studocu | wrong | custom
      selectedChapters: new Set(MAIN_CHAPTER_IDS),
      count: 60,
      timerMinutes: 0,
      shuffleQuestions: true,
      shuffleOptions: true,
      viewAllMode: false
    },

    quiz: null, // active quiz object
    result: null, // graded result object
    reviewFilter: "all",
    timerInterval: null
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(str) {
    let html = escapeHtml(str);
    // Parenthesized exponents first: 2^(n-1), 2^(-3), 2^(e - K)
    html = html.replace(/([A-Za-z0-9\)])\^\(([^()]+)\)/g, "$1<sup>$2</sup>");
    // Simple exponents: 2^7, 2^16, 16^0, (-1)^S, 2^n
    html = html.replace(/([A-Za-z0-9\)])\^(-?[A-Za-z0-9]+)/g, "$1<sup>$2</sup>");
    // Number-base subscripts only (_2, _8, _10, _16), never snake_case identifiers
    html = html.replace(/([0-9A-Fa-f\.]+)_(2|8|10|16)(?![A-Za-z0-9_])/g, "$1<sub>$2</sub>");
    return html;
  }

  function highlightText(text, query) {
    const rich = formatRichText(text);
    if (!query || query.trim().length < 2) return rich;
    const escapedQ = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const rx = new RegExp(`(${escapedQ})`, "gi");
    return rich
      .split(/(<[^>]+>)/g)
      .map((seg) => (seg.startsWith("<") ? seg : seg.replace(rx, "<mark>$1</mark>")))
      .join("");
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  // THEME
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === "dark") {
      document.body.classList.add("dark");
    }
    updateThemeButton();
    document.getElementById("themeToggle").addEventListener("click", () => {
      document.body.classList.toggle("dark");
      const isDark = document.body.classList.contains("dark");
      localStorage.setItem(STORAGE_KEYS.theme, isDark ? "dark" : "light");
      updateThemeButton();
    });
  }

  function updateThemeButton() {
    const isDark = document.body.classList.contains("dark");
    document.getElementById("themeToggle").textContent = isDark ? "Giao diện sáng" : "Giao diện tối";
  }

  // HEADER & NAVIGATION
  function updateHeaderStats() {
    const hwCount = QUESTIONS.filter((q) => q.isHandwritten).length;
    document.getElementById("headerStats").textContent =
      `${CHAPTERS.length} chương lý thuyết (Ch10 cân bằng, Ch11 bản gốc) | ${QUESTIONS.length} câu chính (${hwCount} viết tay) + ${CH11_RAW.length} câu Ch11 bản gốc`;
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabName}`);
    });
    if (tabName === "study") renderStudyTab();
    if (tabName === "quiz") renderQuizTab();
    if (tabName === "history") renderHistoryTab();
  }

  // ================= TAB 1: STUDY =================
  function renderStudySidebar() {
    const hwTotal = SUMMARIES.reduce((acc, s) => acc + (s.handwrittenHighlights ? s.handwrittenHighlights.length : 0), 0);
    document.getElementById("hwSummaryCount").textContent = `${hwTotal} ý`;
    document.getElementById("btnHandwrittenMode").classList.toggle("active", state.studyMode === "handwritten");

    const ul = document.getElementById("chapterNavList");
    ul.innerHTML = CHAPTERS.map((ch) => {
      const isActive = state.studyMode === "chapter" && state.selectedChapterId === ch.id;
      const studied = state.studiedSet.has(ch.id);
      return `
        <li>
          <button type="button" class="chapter-nav-btn ${isActive ? "active" : ""}" data-ch="${ch.id}">
            <span>${escapeHtml(ch.badge)}: ${escapeHtml(ch.shortTitle)}</span>
            <span class="chapter-nav-meta">
              ${studied ? '<span class="studied-dot" title="Đã học xong">Xong</span>' : ""}
              <span>${ch.questionCount}c</span>
            </span>
          </button>
        </li>
      `;
    }).join("");

    ul.querySelectorAll(".chapter-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.studyMode = "chapter";
        state.selectedChapterId = btn.dataset.ch;
        state.searchQuery = "";
        document.getElementById("studySearch").value = "";
        renderStudyTab();
      });
    });
  }

  function renderSectionCard(sec, query) {
    const summaryHtml = sec.summary
      ? `<p class="muted" style="margin-top:0">${highlightText(sec.summary, query)}</p>`
      : "";

    const bulletsHtml = (sec.bullets || []).length
      ? `<ul>${sec.bullets.map((b) => `<li>${highlightText(b, query)}</li>`).join("")}</ul>`
      : "";

    const tableList = (sec.tables && sec.tables.length)
      ? sec.tables
      : (sec.table && sec.table.rows && sec.table.rows.length ? [sec.table] : []);

    const tablesHtml = tableList
      .filter((t) => t && t.headers && t.rows && t.rows.length)
      .map((t) => `
        <div class="table-wrap">
          ${t.title ? `<div class="small-text" style="font-weight:700;margin-bottom:6px">${highlightText(t.title, query)}</div>` : ""}
          <table class="data-table">
            <thead>
              <tr>${t.headers.map((h) => `<th>${highlightText(h, query)}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${t.rows
                .map((row) => `<tr>${row.map((cell) => `<td>${highlightText(cell, query)}</td>`).join("")}</tr>`)
                .join("")}
            </tbody>
          </table>
        </div>
      `)
      .join("");

    let formulasHtml = "";
    if (sec.formulas && sec.formulas.length) {
      formulasHtml = `
        <div class="formula-box">
          <div class="formula-box-title">Công thức, Quy tắc &amp; Ví dụ cần nhớ</div>
          <ul>
            ${sec.formulas.map((f) => `<li>${highlightText(f, query)}</li>`).join("")}
          </ul>
        </div>
      `;
    }

    let notesHtml = "";
    if (sec.notes && sec.notes.length) {
      notesHtml = sec.notes
        .map((n) => `<div class="formula-box"><strong>Ghi chú:</strong> ${highlightText(n, query)}</div>`)
        .join("");
    }

    return `
      <div class="card study-section-card">
        <h3>${highlightText(sec.heading, query)}</h3>
        ${summaryHtml}
        ${bulletsHtml}
        ${formulasHtml}
        ${tablesHtml}
        ${notesHtml}
      </div>
    `;
  }

  function renderStudyContent() {
    const area = document.getElementById("studyContentArea");

    if (state.studyMode === "search" && state.searchQuery.trim().length >= 2) {
      const q = state.searchQuery.trim();
      const qLower = q.toLowerCase();
      const matches = [];

      SUMMARIES.forEach((ch) => {
        (ch.handwrittenHighlights || []).forEach((item) => {
          if (item.toLowerCase().includes(qLower)) {
            matches.push({ ch, type: "Bản viết tay", heading: ch.title, html: `<p>${highlightText(item, q)}</p>` });
          }
        });
        (ch.sections || []).forEach((sec) => {
          const tbls = (sec.tables && sec.tables.length) ? sec.tables : (sec.table ? [sec.table] : []);
          const blob = [
            sec.heading,
            sec.summary || "",
            ...(sec.bullets || []),
            ...(sec.formulas || []),
            ...(sec.notes || []),
            ...tbls.flatMap((t) => [t.title || "", ...(t.headers || []), ...(t.rows || []).flat()])
          ]
            .join(" ")
            .toLowerCase();
          if (blob.includes(qLower)) {
            matches.push({ ch, type: ch.badge, heading: `${ch.shortTitle}: ${sec.heading}`, html: renderSectionCard(sec, q) });
          }
        });
      });

      if (!matches.length) {
        area.innerHTML = `<div class="card"><h3>Không tìm thấy kết quả cho "${escapeHtml(q)}"</h3><p class="muted">Bro thử gõ từ khóa ngắn hơn (ví dụ: bù 2, OSI, CPU, AI, Waterfall).</p></div>`;
        return;
      }

      area.innerHTML = `
        <div class="study-article">
          <div class="card">
            <h2>Kết quả tìm kiếm cho "${escapeHtml(q)}" (${matches.length} mục)</h2>
          </div>
          ${matches
            .map((m) =>
              m.type === "Bản viết tay"
                ? `<div class="hw-callout"><h3>${escapeHtml(m.ch.title)} (Bản viết tay)</h3>${m.html}</div>`
                : m.html
            )
            .join("")}
        </div>
      `;
      return;
    }

    if (state.studyMode === "handwritten") {
      area.innerHTML = `
        <div class="study-article">
          <div class="card">
            <span class="chapter-badge">Tổng hợp vở ghi tay trên lớp</span>
            <h2>Trọng tâm Bản viết tay &amp; Lời thầy nhấn mạnh</h2>
            <p class="muted">Gom toàn bộ các ý đóng khung, đánh sao và lưu ý ra đề từ 28 trang bản viết tay để bro đọc lướt trước khi bấm làm trắc nghiệm.</p>
          </div>
          ${SUMMARIES.filter((ch) => ch.handwrittenHighlights && ch.handwrittenHighlights.length)
            .map(
              (ch) => `
            <div class="hw-callout">
              <h3>${escapeHtml(ch.title)}</h3>
              <ul>
                ${ch.handwrittenHighlights.map((h) => `<li>${formatRichText(h)}</li>`).join("")}
              </ul>
            </div>
          `
            )
            .join("")}
          <div class="card chapter-footer-actions">
            <span class="muted">Đã nắm hết ý chính trong vở ghi chưa bro?</span>
            <button type="button" class="primary-btn" id="quizFromHwBtn">Làm trắc nghiệm Bản viết tay</button>
          </div>
        </div>
      `;
      document.getElementById("quizFromHwBtn").addEventListener("click", () => {
        state.setup.preset = "handwritten";
        state.setup.selectedChapters = new Set(MAIN_CHAPTER_IDS);
        state.setup.count = "all";
        switchTab("quiz");
      });
      return;
    }

    const ch = SUMMARIES.find((s) => s.id === state.selectedChapterId) || SUMMARIES[0];
    if (!ch) {
      area.innerHTML = `<div class="card">Chưa có dữ liệu tóm tắt.</div>`;
      return;
    }

    const studied = state.studiedSet.has(ch.id);
    const meta = CHAPTERS.find((c) => c.id === ch.id) || { questionCount: 0 };
    const audioId = ch.audioId || meta.audioId || ch.id;

    const hwHtml =
      ch.handwrittenHighlights && ch.handwrittenHighlights.length
        ? `
      <div class="hw-callout">
        <h3>Trọng tâm từ Bản viết tay</h3>
        <ul>
          ${ch.handwrittenHighlights.map((item) => `<li>${formatRichText(item)}</li>`).join("")}
        </ul>
      </div>
    `
        : "";

    area.innerHTML = `
      <div class="study-article">
        <div class="card chapter-hero">
          <div>
            <span class="chapter-badge">${escapeHtml(ch.badge)} | ${meta.questionCount} câu trắc nghiệm</span>
            <h2>${escapeHtml(ch.title)}</h2>
            <p class="muted" style="margin:0">${formatRichText(ch.overview || "")}</p>
          </div>
          <div class="inline-actions">
            <button type="button" class="secondary-btn small" id="toggleStudiedBtn">
              ${studied ? "Đã đánh dấu học xong" : "Đánh dấu đã học xong"}
            </button>
            <button type="button" class="primary-btn small" id="quizThisChapterBtn">
              Làm trắc nghiệm chương này
            </button>
          </div>
        </div>

        <div class="audio-card">
          <div class="audio-card-top">
            <span class="audio-card-title">Nghe tóm tắt lý thuyết ${escapeHtml(ch.badge)} (Audio tiếng Việt)</span>
            <div class="speed-pills" id="audioSpeedPills">
              <button type="button" class="speed-pill active" data-rate="1">1x</button>
              <button type="button" class="speed-pill" data-rate="1.25">1.25x</button>
              <button type="button" class="speed-pill" data-rate="1.5">1.5x</button>
              <button type="button" class="speed-pill" data-rate="1.75">1.75x</button>
            </div>
          </div>
          <div class="audio-controls-row">
            <audio id="chapterAudioPlayer" class="audio-player" controls preload="metadata" src="audio/${escapeHtml(audioId)}.mp3"></audio>
            <a class="secondary-btn small" href="audio/${escapeHtml(audioId)}.mp3" download="${escapeHtml(ch.id)}_ly_thuyet.mp3" style="text-decoration:none">
              Tải MP3
            </a>
          </div>
        </div>

        ${hwHtml}

        ${(ch.sections || []).map((sec) => renderSectionCard(sec, "")).join("")}

        <div class="card chapter-footer-actions">
          <button type="button" class="secondary-btn" id="prevChapterStudyBtn">Chương trước</button>
          <button type="button" class="primary-btn" id="quizChapterBottomBtn">Luyện trắc nghiệm ${escapeHtml(ch.badge)}</button>
          <button type="button" class="secondary-btn" id="nextChapterStudyBtn">Chương tiếp theo</button>
        </div>
      </div>
    `;

    document.getElementById("toggleStudiedBtn").addEventListener("click", () => {
      if (state.studiedSet.has(ch.id)) {
        state.studiedSet.delete(ch.id);
      } else {
        state.studiedSet.add(ch.id);
      }
      saveJson(STORAGE_KEYS.studied, Array.from(state.studiedSet));
      renderStudyTab();
    });

    const audioEl = document.getElementById("chapterAudioPlayer");
    document.querySelectorAll("#audioSpeedPills .speed-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const rate = Number(pill.dataset.rate);
        if (audioEl) audioEl.playbackRate = rate;
        document.querySelectorAll("#audioSpeedPills .speed-pill").forEach((p) => {
          p.classList.toggle("active", p === pill);
        });
      });
    });

    const jumpQuizChapter = () => {
      state.setup.preset = "custom";
      state.setup.selectedChapters = new Set([ch.id]);
      state.setup.count = "all";
      state.quiz = null;
      state.result = null;
      switchTab("quiz");
    };
    document.getElementById("quizThisChapterBtn").addEventListener("click", jumpQuizChapter);
    document.getElementById("quizChapterBottomBtn").addEventListener("click", jumpQuizChapter);

    const curIdx = SUMMARIES.findIndex((s) => s.id === ch.id);
    const prevBtn = document.getElementById("prevChapterStudyBtn");
    const nextBtn = document.getElementById("nextChapterStudyBtn");
    prevBtn.disabled = curIdx <= 0;
    nextBtn.disabled = curIdx >= SUMMARIES.length - 1;
    prevBtn.addEventListener("click", () => {
      if (curIdx > 0) {
        state.selectedChapterId = SUMMARIES[curIdx - 1].id;
        renderStudyTab();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
    nextBtn.addEventListener("click", () => {
      if (curIdx < SUMMARIES.length - 1) {
        state.selectedChapterId = SUMMARIES[curIdx + 1].id;
        renderStudyTab();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  function renderStudyTab() {
    renderStudySidebar();
    renderStudyContent();
  }

  // ================= TAB 2: QUIZ =================
  function getFilteredPool() {
    const preset = state.setup.preset;
    if (preset === "wrong") {
      return ALL_QUESTIONS.filter((q) => state.wrongSet.has(q.id));
    }

    let pool = QUESTIONS.filter((q) =>
      state.setup.selectedChapters.has(q.chapter) ||
      (state.setup.selectedChapters.has("ch10") && q.source === "Đề ôn Studocu")
    );

    if (state.setup.selectedChapters.has("ch11") && preset !== "handwritten") {
      const rawAdd = preset === "studocu"
        ? CH11_RAW.filter((q) => q.source === "Đề ôn Studocu")
        : CH11_RAW;
      pool = pool.concat(rawAdd);
    }

    if (preset === "handwritten") {
      pool = pool.filter((q) => q.isHandwritten);
    } else if (preset === "studocu") {
      pool = pool.filter((q) => q.source === "Đề ôn Studocu");
    }
    return pool;
  }

  function renderQuizTab() {
    const setupView = document.getElementById("quiz-setup-view");
    const activeView = document.getElementById("quiz-active-view");
    const resultView = document.getElementById("quiz-result-view");

    setupView.classList.remove("active");
    activeView.classList.remove("active");
    resultView.classList.remove("active");

    if (state.quiz) {
      activeView.classList.add("active");
      renderActiveQuiz();
    } else if (state.result) {
      resultView.classList.add("active");
      renderResultView();
    } else {
      setupView.classList.add("active");
      renderQuizSetup();
    }
  }

  function renderQuizSetup() {
    const wrongBtn = document.getElementById("presetWrongBtn");
    wrongBtn.textContent = `Ôn lại câu đã sai (${state.wrongSet.size})`;
    wrongBtn.disabled = state.wrongSet.size === 0;

    document.querySelectorAll(".preset-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.preset === state.setup.preset);
    });

    const pickerBlock = document.getElementById("chapterPickerBlock");
    pickerBlock.style.opacity = state.setup.preset === "wrong" ? "0.45" : "1";
    pickerBlock.style.pointerEvents = state.setup.preset === "wrong" ? "none" : "auto";

    const grid = document.getElementById("chapterCheckGrid");
    grid.innerHTML = CHAPTERS.map((ch) => {
      const checked = state.setup.selectedChapters.has(ch.id);
      return `
        <label class="chapter-check-item ${checked ? "checked" : ""}">
          <input type="checkbox" value="${ch.id}" ${checked ? "checked" : ""} />
          <span>${escapeHtml(ch.badge)}: ${escapeHtml(ch.shortTitle)}</span>
          <span class="chapter-check-meta">${ch.questionCount}c</span>
        </label>
      `;
    }).join("");

    grid.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener("change", () => {
        if (cb.checked) state.setup.selectedChapters.add(cb.value);
        else state.setup.selectedChapters.delete(cb.value);
        if (state.setup.preset === "all" || state.setup.preset === "exam45") {
          state.setup.preset = "custom";
        }
        renderQuizSetup();
      });
    });

    document.querySelectorAll(".count-pill").forEach((pill) => {
      const val = pill.dataset.count === "all" ? "all" : Number(pill.dataset.count);
      pill.classList.toggle("active", state.setup.count === val);
    });

    document.getElementById("quizTimerSelect").value = String(state.setup.timerMinutes);
    document.getElementById("optShuffleQuestions").checked = state.setup.shuffleQuestions;
    document.getElementById("optShuffleOptions").checked = state.setup.shuffleOptions;
    document.getElementById("optViewAllMode").checked = state.setup.viewAllMode;

    const pool = getFilteredPool();
    document.getElementById("availableCountText").textContent = pool.length;
    const startBtn = document.getElementById("startQuizBtn");
    startBtn.disabled = pool.length === 0;

    // Saved active quiz check
    const savedActive = loadJson(STORAGE_KEYS.activeQuiz, null);
    const resumeBox = document.getElementById("resumeBannerContainer");
    if (savedActive && savedActive.items && savedActive.items.length) {
      const answered = Object.keys(savedActive.answers || {}).length;
      resumeBox.innerHTML = `
        <div class="resume-banner">
          <span>Đang có bài làm dở (${answered}/${savedActive.items.length} câu)</span>
          <button type="button" class="primary-btn small" id="resumeSavedBtn">Làm tiếp</button>
          <button type="button" class="text-btn danger" id="discardSavedBtn">Hủy</button>
        </div>
      `;
      document.getElementById("resumeSavedBtn").addEventListener("click", () => {
        state.quiz = savedActive;
        startQuizTimer();
        renderQuizTab();
      });
      document.getElementById("discardSavedBtn").addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEYS.activeQuiz);
        renderQuizSetup();
      });
    } else {
      resumeBox.innerHTML = "";
    }
  }

  function startNewQuiz(customQuestionList, customLabel) {
    let pool = customQuestionList ? customQuestionList.slice() : getFilteredPool();
    if (!pool.length) return;

    if (state.setup.shuffleQuestions) {
      pool = shuffleArray(pool);
    }

    if (!customQuestionList && state.setup.count !== "all") {
      pool = pool.slice(0, Number(state.setup.count));
    }

    const items = pool.map((q) => {
      let indices = [0, 1, 2, 3];
      if (state.setup.shuffleOptions) {
        indices = shuffleArray(indices);
      }
      const mappedOptions = indices.map((origIdx) => q.options[origIdx]);
      const newAnswer = indices.indexOf(q.answer);
      return {
        id: q.id,
        chapter: q.chapter,
        source: q.source,
        isHandwritten: q.isHandwritten,
        question: q.question,
        options: mappedOptions,
        answer: newAnswer,
        explanation: q.explanation
      };
    });

    const presetLabels = {
      all: "Toàn bộ môn",
      exam45: "Thi thử 45 câu",
      handwritten: "Bản viết tay",
      studocu: "Đề ôn Studocu",
      wrong: "Ôn lại câu sai",
      custom: "Theo chương đã chọn"
    };

    state.quiz = {
      scopeLabel: customLabel || presetLabels[state.setup.preset] || "Luyện tập",
      items,
      answers: {}, // index -> selected option 0..3
      flags: {}, // index -> true
      currentIdx: 0,
      viewAll: state.setup.viewAllMode,
      startedAt: Date.now(),
      elapsedSeconds: 0,
      timerLimitSeconds: state.setup.timerMinutes > 0 ? state.setup.timerMinutes * 60 : 0
    };
    state.result = null;

    saveJson(STORAGE_KEYS.activeQuiz, state.quiz);
    startQuizTimer();
    renderQuizTab();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startQuizTimer() {
    clearInterval(state.timerInterval);
    if (!state.quiz) return;
    updateTimerDisplay();
    state.timerInterval = setInterval(() => {
      if (!state.quiz) {
        clearInterval(state.timerInterval);
        return;
      }
      state.quiz.elapsedSeconds += 1;
      saveJson(STORAGE_KEYS.activeQuiz, state.quiz);
      updateTimerDisplay();
      if (state.quiz.timerLimitSeconds > 0 && state.quiz.elapsedSeconds >= state.quiz.timerLimitSeconds) {
        clearInterval(state.timerInterval);
        gradeAndFinishQuiz();
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const el = document.getElementById("quizTimerDisplay");
    if (!state.quiz || !el) return;
    if (state.quiz.timerLimitSeconds > 0) {
      const rem = Math.max(0, state.quiz.timerLimitSeconds - state.quiz.elapsedSeconds);
      el.textContent = `Còn ${formatDuration(rem)}`;
      el.classList.toggle("urgent", rem <= 120);
    } else {
      el.textContent = formatDuration(state.quiz.elapsedSeconds);
      el.classList.remove("urgent");
    }
  }

  function renderActiveQuiz() {
    const quiz = state.quiz;
    const total = quiz.items.length;
    const answeredCount = Object.keys(quiz.answers).length;
    const pct = total ? Math.round((answeredCount / total) * 100) : 0;

    document.getElementById("quizScopeBadge").textContent = quiz.scopeLabel;
    document.getElementById("quizProgressText").textContent = `Đã làm: ${answeredCount} / ${total}`;
    document.getElementById("navAnsweredSummary").textContent = `${answeredCount}/${total}`;
    document.getElementById("quizProgressFill").style.width = `${pct}%`;
    document.getElementById("toggleLayoutBtn").textContent = quiz.viewAll ? "Xem từng câu" : "Xem tất cả câu";

    const container = document.getElementById("quizQuestionContainer");
    const chapterMap = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]));

    const buildCard = (item, idx, showFooterNav) => {
      const ch = chapterMap[item.chapter] || { badge: item.chapter };
      const chosen = quiz.answers[idx];
      const flagged = Boolean(quiz.flags[idx]);
      return `
        <div class="card question-card" id="qcard-${idx}">
          <div class="q-meta-row">
            <div class="q-badges">
              <span class="q-number">Câu ${idx + 1} / ${total}</span>
              <span class="badge-pill">${escapeHtml(ch.badge)}</span>
              <span class="source-badge ${item.isHandwritten ? "hw" : ""}">${escapeHtml(item.source)}</span>
            </div>
            <button type="button" class="flag-btn ${flagged ? "flagged" : ""}" data-flag="${idx}">
              ${flagged ? "Đã đánh dấu xem lại" : "Đánh dấu xem lại"}
            </button>
          </div>
          <p class="q-text">${formatRichText(item.question)}</p>
          <div class="options-list">
            ${item.options
              .map(
                (opt, optIdx) => `
              <button type="button" class="option-btn ${chosen === optIdx ? "selected" : ""}" data-q="${idx}" data-opt="${optIdx}">
                <span class="option-letter">${LETTERS[optIdx]}</span>
                <span>${formatRichText(opt)}</span>
              </button>
            `
              )
              .join("")}
          </div>
          ${
            showFooterNav
              ? `
            <div class="q-nav-footer">
              <button type="button" class="secondary-btn" id="prevQBtn" ${idx === 0 ? "disabled" : ""}>Câu trước</button>
              <span class="muted small-text">Phím tắt: A/B/C/D chọn, mũi tên trái/phải đổi câu</span>
              <button type="button" class="primary-btn" id="nextQBtn">${idx === total - 1 ? "Tới nút Nộp bài" : "Câu tiếp theo"}</button>
            </div>
          `
              : ""
          }
        </div>
      `;
    };

    if (quiz.viewAll) {
      container.innerHTML = quiz.items.map((item, idx) => buildCard(item, idx, false)).join("");
    } else {
      const idx = quiz.currentIdx;
      container.innerHTML = buildCard(quiz.items[idx], idx, true);
      document.getElementById("prevQBtn").addEventListener("click", () => {
        if (quiz.currentIdx > 0) {
          quiz.currentIdx -= 1;
          saveJson(STORAGE_KEYS.activeQuiz, quiz);
          renderActiveQuiz();
        }
      });
      document.getElementById("nextQBtn").addEventListener("click", () => {
        if (quiz.currentIdx < total - 1) {
          quiz.currentIdx += 1;
          saveJson(STORAGE_KEYS.activeQuiz, quiz);
          renderActiveQuiz();
        } else {
          handleRequestSubmit();
        }
      });
    }

    container.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = Number(btn.dataset.q);
        const optIdx = Number(btn.dataset.opt);
        quiz.answers[qIdx] = optIdx;
        saveJson(STORAGE_KEYS.activeQuiz, quiz);
        if (quiz.viewAll) {
          // Update only card DOM for snappy scroll feel
          const card = document.getElementById(`qcard-${qIdx}`);
          card.querySelectorAll(".option-btn").forEach((b) => {
            b.classList.toggle("selected", Number(b.dataset.opt) === optIdx);
          });
          updateQuizBarsAndNav();
        } else {
          renderActiveQuiz();
        }
      });
    });

    container.querySelectorAll(".flag-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = Number(btn.dataset.flag);
        if (quiz.flags[qIdx]) delete quiz.flags[qIdx];
        else quiz.flags[qIdx] = true;
        saveJson(STORAGE_KEYS.activeQuiz, quiz);
        renderActiveQuiz();
      });
    });

    updateQuizBarsAndNav();
  }

  function updateQuizBarsAndNav() {
    const quiz = state.quiz;
    if (!quiz) return;
    const total = quiz.items.length;
    const answeredCount = Object.keys(quiz.answers).length;
    const pct = total ? Math.round((answeredCount / total) * 100) : 0;
    document.getElementById("quizProgressText").textContent = `Đã làm: ${answeredCount} / ${total}`;
    document.getElementById("navAnsweredSummary").textContent = `${answeredCount}/${total}`;
    document.getElementById("quizProgressFill").style.width = `${pct}%`;

    const grid = document.getElementById("questionGridNav");
    grid.innerHTML = quiz.items
      .map((_, idx) => {
        const isAns = quiz.answers[idx] !== undefined;
        const isFlag = Boolean(quiz.flags[idx]);
        const isCur = !quiz.viewAll && quiz.currentIdx === idx;
        return `<button type="button" class="q-grid-btn ${isAns ? "answered" : ""} ${isFlag ? "flagged" : ""} ${
          isCur ? "current" : ""
        }" data-jump="${idx}">${idx + 1}</button>`;
      })
      .join("");

    grid.querySelectorAll(".q-grid-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.jump);
        if (quiz.viewAll) {
          const target = document.getElementById(`qcard-${idx}`);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
          quiz.currentIdx = idx;
          saveJson(STORAGE_KEYS.activeQuiz, quiz);
          renderActiveQuiz();
        }
      });
    });
  }

  function handleRequestSubmit() {
    if (!state.quiz) return;
    const total = state.quiz.items.length;
    const answered = Object.keys(state.quiz.answers).length;
    const remaining = total - answered;
    const modal = document.getElementById("confirmModal");
    document.getElementById("modalTitle").textContent = "Xác nhận nộp bài";
    document.getElementById("modalMessage").textContent =
      remaining > 0
        ? `Bro mới làm ${answered}/${total} câu (còn ${remaining} câu chưa chọn đáp án). Nộp bài ngay để chấm điểm và mở khóa đáp án?`
        : `Bro đã hoàn thành cả ${total}/${total} câu. Nộp bài ngay để xem điểm và giải thích chi tiết?`;
    modal.hidden = false;
  }

  function gradeAndFinishQuiz() {
    const quiz = state.quiz;
    if (!quiz) return;
    clearInterval(state.timerInterval);
    localStorage.removeItem(STORAGE_KEYS.activeQuiz);

    let correctCount = 0;
    let unansweredCount = 0;
    const chapterStats = {};
    const reviewedItems = quiz.items.map((item, idx) => {
      const userChoice = quiz.answers[idx];
      const isUnanswered = userChoice === undefined;
      const isCorrect = !isUnanswered && userChoice === item.answer;
      if (isUnanswered) unansweredCount += 1;
      if (isCorrect) correctCount += 1;

      if (!chapterStats[item.chapter]) {
        chapterStats[item.chapter] = { total: 0, correct: 0 };
      }
      chapterStats[item.chapter].total += 1;
      if (isCorrect) chapterStats[item.chapter].correct += 1;

      // Update wrong bank in localStorage
      if (isCorrect) {
        state.wrongSet.delete(item.id);
      } else {
        state.wrongSet.add(item.id);
      }

      return {
        ...item,
        index: idx,
        userChoice,
        isUnanswered,
        isCorrect,
        flagged: Boolean(quiz.flags[idx])
      };
    });

    saveJson(STORAGE_KEYS.wrongIds, Array.from(state.wrongSet));

    const total = quiz.items.length;
    const score10 = total ? ((correctCount / total) * 10).toFixed(2) : "0.00";
    const accuracy = total ? Math.round((correctCount / total) * 100) : 0;

    state.result = {
      scopeLabel: quiz.scopeLabel,
      total,
      correctCount,
      wrongCount: total - correctCount - unansweredCount,
      unansweredCount,
      score10,
      accuracy,
      elapsedSeconds: quiz.elapsedSeconds,
      chapterStats,
      items: reviewedItems
    };

    state.history.unshift({
      timestamp: new Date().toLocaleString("vi-VN"),
      scopeLabel: quiz.scopeLabel,
      total,
      correctCount,
      score10,
      accuracy,
      elapsedSeconds: quiz.elapsedSeconds
    });
    state.history = state.history.slice(0, 30);
    saveJson(STORAGE_KEYS.history, state.history);

    state.quiz = null;
    state.reviewFilter = "all";
    renderQuizTab();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderResultView() {
    const res = state.result;
    if (!res) return;

    const missedCount = res.wrongCount + res.unansweredCount;
    document.getElementById("resultHeroCard").innerHTML = `
      <div>
        <span class="badge-pill">${escapeHtml(res.scopeLabel)}</span>
        <div class="score-big">${res.score10} / 10 điểm</div>
        <div class="result-metrics">
          <span class="metric-chip">Đúng: <strong>${res.correctCount}/${res.total}</strong> (${res.accuracy}%)</span>
          <span class="metric-chip">Sai: <strong>${res.wrongCount}</strong></span>
          <span class="metric-chip">Chưa làm: <strong>${res.unansweredCount}</strong></span>
          <span class="metric-chip">Thời gian: <strong>${formatDuration(res.elapsedSeconds)}</strong></span>
        </div>
      </div>
      <div class="result-actions">
        ${
          missedCount > 0
            ? `<button type="button" class="primary-btn" id="retryMissedBtn">Làm lại ${missedCount} câu sai / chưa làm</button>`
            : ""
        }
        <button type="button" class="secondary-btn" id="newQuizBtn">Làm đề mới</button>
        <button type="button" class="secondary-btn" id="backStudyBtn">Về tóm tắt lý thuyết</button>
      </div>
    `;

    const retryBtn = document.getElementById("retryMissedBtn");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        const missedIds = new Set(res.items.filter((it) => !it.isCorrect).map((it) => it.id));
        const originalQuestions = ALL_QUESTIONS.filter((q) => missedIds.has(q.id));
        startNewQuiz(originalQuestions, "Làm lại câu chưa đúng");
      });
    }
    document.getElementById("newQuizBtn").addEventListener("click", () => {
      state.result = null;
      renderQuizTab();
    });
    document.getElementById("backStudyBtn").addEventListener("click", () => {
      switchTab("study");
    });

    // Breakdown table
    const chMap = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]));
    const breakdownRows = Object.entries(res.chapterStats)
      .map(([cid, st]) => {
        const ch = chMap[cid] || { title: cid, order: 99 };
        const pct = Math.round((st.correct / st.total) * 100);
        return { order: ch.order, title: ch.title, ...st, pct };
      })
      .sort((a, b) => a.order - b.order);

    document.getElementById("resultChapterBreakdown").innerHTML = `
      <table class="data-table">
        <thead>
          <tr><th>Chương</th><th>Số câu đúng</th><th>Tỷ lệ</th><th>Đánh giá</th></tr>
        </thead>
        <tbody>
          ${breakdownRows
            .map(
              (r) => `
            <tr>
              <td>${escapeHtml(r.title)}</td>
              <td>${r.correct} / ${r.total}</td>
              <td><strong>${r.pct}%</strong></td>
              <td>${r.pct >= 80 ? "Vững kiến thức" : r.pct >= 50 ? "Cần ôn thêm" : "Nên đọc lại tóm tắt chương này"}</td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    `;

    renderReviewList();
  }

  function renderReviewList() {
    const res = state.result;
    if (!res) return;

    document.querySelectorAll("#reviewFilterPills .filter-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.filter === state.reviewFilter);
    });

    const filtered = res.items.filter((item) => {
      if (state.reviewFilter === "wrong") return !item.isCorrect && !item.isUnanswered;
      if (state.reviewFilter === "correct") return item.isCorrect;
      if (state.reviewFilter === "unanswered") return item.isUnanswered;
      if (state.reviewFilter === "flagged") return item.flagged;
      return true;
    });

    const chMap = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]));
    const container = document.getElementById("reviewListContainer");
    if (!filtered.length) {
      container.innerHTML = `<p class="muted">Không có câu nào trong bộ lọc này.</p>`;
      return;
    }

    container.innerHTML = filtered
      .map((item) => {
        const ch = chMap[item.chapter] || { badge: item.chapter };
        const statusClass = item.isCorrect ? "is-correct" : item.isUnanswered ? "is-unanswered" : "is-wrong";
        const statusText = item.isCorrect ? "Đúng" : item.isUnanswered ? "Chưa làm" : "Sai";
        return `
          <div class="review-item ${statusClass}">
            <div class="q-meta-row">
              <div class="q-badges">
                <span class="q-number">Câu ${item.index + 1} (${statusText})</span>
                <span class="badge-pill">${escapeHtml(ch.badge)}</span>
                <span class="source-badge ${item.isHandwritten ? "hw" : ""}">${escapeHtml(item.source)}</span>
              </div>
            </div>
            <p class="q-text">${formatRichText(item.question)}</p>
            <div>
              ${item.options
                .map((opt, optIdx) => {
                  const isCorrectOpt = optIdx === item.answer;
                  const isUserOpt = optIdx === item.userChoice;
                  let cls = "";
                  let tag = "";
                  if (isCorrectOpt) {
                    cls = "opt-correct";
                    tag = isUserOpt ? "Bro chọn (Đúng)" : "Đáp án đúng";
                  } else if (isUserOpt) {
                    cls = "opt-wrong";
                    tag = "Bro chọn";
                  }
                  return `
                    <div class="review-opt ${cls}">
                      <span><strong>${LETTERS[optIdx]}.</strong> ${formatRichText(opt)}</span>
                      ${tag ? `<span>${tag}</span>` : ""}
                    </div>
                  `;
                })
                .join("")}
            </div>
            <div class="explanation-box">
              <strong>Giải thích:</strong> ${formatRichText(item.explanation)}
            </div>
          </div>
        `;
      })
      .join("");
  }

  // ================= TAB 3: HISTORY =================
  function renderHistoryTab() {
    const studiedCount = state.studiedSet.size;
    const avgScore = state.history.length
      ? (state.history.reduce((s, h) => s + Number(h.score10), 0) / state.history.length).toFixed(2)
      : "0.00";

    document.getElementById("historyStatsGrid").innerHTML = `
      <div class="stat-box">
        <div class="stat-val">${studiedCount} / ${CHAPTERS.length}</div>
        <div class="stat-label">Chương đã học lý thuyết</div>
      </div>
      <div class="stat-box">
        <div class="stat-val">${state.history.length}</div>
        <div class="stat-label">Số đề đã hoàn thành</div>
      </div>
      <div class="stat-box">
        <div class="stat-val">${avgScore}</div>
        <div class="stat-label">Điểm trung bình (thang 10)</div>
      </div>
      <div class="stat-box">
        <div class="stat-val">${state.wrongSet.size}</div>
        <div class="stat-label">Câu cần ôn lại trong kho sai</div>
      </div>
    `;

    const drillBtn = document.getElementById("drillWrongBtn");
    drillBtn.disabled = state.wrongSet.size === 0;

    const wrongPreview = document.getElementById("wrongBankPreview");
    if (!state.wrongSet.size) {
      wrongPreview.innerHTML = `<p class="muted">Hiện chưa có câu sai nào được lưu. Cứ làm bài xong, câu nào nhầm sẽ tự gom vào đây.</p>`;
    } else {
      const wrongQs = ALL_QUESTIONS.filter((q) => state.wrongSet.has(q.id)).slice(0, 12);
      wrongPreview.innerHTML = `
        <ul>
          ${wrongQs.map((q) => `<li><strong>${q.id}</strong> (${escapeHtml(q.chapter)}): ${formatRichText(q.question)}</li>`).join("")}
        </ul>
        ${state.wrongSet.size > 12 ? `<p class="muted small-text">Và ${state.wrongSet.size - 12} câu khác...</p>` : ""}
      `;
    }

    const histBox = document.getElementById("attemptHistoryTable");
    if (!state.history.length) {
      histBox.innerHTML = `<p class="muted">Bro chưa nộp bài nào.</p>`;
    } else {
      histBox.innerHTML = `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Thời gian</th><th>Phạm vi</th><th>Kết quả</th><th>Điểm</th><th>Thời lượng</th></tr>
            </thead>
            <tbody>
              ${state.history
                .map(
                  (h) => `
                <tr>
                  <td>${escapeHtml(h.timestamp)}</td>
                  <td>${escapeHtml(h.scopeLabel)}</td>
                  <td>${h.correctCount}/${h.total} (${h.accuracy}%)</td>
                  <td><strong>${h.score10}</strong></td>
                  <td>${formatDuration(h.elapsedSeconds || 0)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  // EVENT BINDING
  function bindEvents() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("studySearch").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      if (state.searchQuery.trim().length >= 2) {
        state.studyMode = "search";
      } else if (state.studyMode === "search") {
        state.studyMode = "chapter";
      }
      renderStudyTab();
    });

    document.getElementById("btnHandwrittenMode").addEventListener("click", () => {
      state.studyMode = "handwritten";
      state.searchQuery = "";
      document.getElementById("studySearch").value = "";
      renderStudyTab();
    });

    // Presets
    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = btn.dataset.preset;
        state.setup.preset = p;
        if (p === "all") {
          state.setup.selectedChapters = new Set(MAIN_CHAPTER_IDS);
          state.setup.count = 60;
          state.setup.timerMinutes = 0;
        } else if (p === "exam45") {
          state.setup.selectedChapters = new Set(MAIN_CHAPTER_IDS);
          state.setup.count = 45;
          state.setup.timerMinutes = 45;
        } else if (p === "handwritten" || p === "studocu") {
          state.setup.selectedChapters = new Set(MAIN_CHAPTER_IDS);
          state.setup.count = "all";
        } else if (p === "wrong") {
          state.setup.count = "all";
        }
        renderQuizSetup();
      });
    });

    document.getElementById("selectAllChaptersBtn").addEventListener("click", () => {
      state.setup.selectedChapters = new Set(MAIN_CHAPTER_IDS);
      renderQuizSetup();
    });
    document.getElementById("clearAllChaptersBtn").addEventListener("click", () => {
      state.setup.selectedChapters.clear();
      renderQuizSetup();
    });

    document.querySelectorAll(".count-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.setup.count = pill.dataset.count === "all" ? "all" : Number(pill.dataset.count);
        renderQuizSetup();
      });
    });

    document.getElementById("quizTimerSelect").addEventListener("change", (e) => {
      state.setup.timerMinutes = Number(e.target.value);
    });
    document.getElementById("optShuffleQuestions").addEventListener("change", (e) => {
      state.setup.shuffleQuestions = e.target.checked;
    });
    document.getElementById("optShuffleOptions").addEventListener("change", (e) => {
      state.setup.shuffleOptions = e.target.checked;
    });
    document.getElementById("optViewAllMode").addEventListener("change", (e) => {
      state.setup.viewAllMode = e.target.checked;
    });

    document.getElementById("startQuizBtn").addEventListener("click", () => startNewQuiz());
    document.getElementById("submitQuizBtn").addEventListener("click", handleRequestSubmit);
    document.getElementById("toggleLayoutBtn").addEventListener("click", () => {
      if (!state.quiz) return;
      state.quiz.viewAll = !state.quiz.viewAll;
      saveJson(STORAGE_KEYS.activeQuiz, state.quiz);
      renderActiveQuiz();
    });

    document.getElementById("exitQuizBtn").addEventListener("click", () => {
      clearInterval(state.timerInterval);
      state.quiz = null;
      renderQuizTab();
    });

    document.getElementById("modalCancelBtn").addEventListener("click", () => {
      document.getElementById("confirmModal").hidden = true;
    });
    document.getElementById("modalConfirmBtn").addEventListener("click", () => {
      document.getElementById("confirmModal").hidden = true;
      gradeAndFinishQuiz();
    });

    document.querySelectorAll("#reviewFilterPills .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.reviewFilter = pill.dataset.filter;
        renderReviewList();
      });
    });

    document.getElementById("drillWrongBtn").addEventListener("click", () => {
      const qs = ALL_QUESTIONS.filter((q) => state.wrongSet.has(q.id));
      if (!qs.length) return;
      switchTab("quiz");
      startNewQuiz(qs, "Ôn lại kho câu sai");
    });

    document.getElementById("clearWrongBtn").addEventListener("click", () => {
      state.wrongSet.clear();
      saveJson(STORAGE_KEYS.wrongIds, []);
      renderHistoryTab();
    });

    document.getElementById("clearHistoryBtn").addEventListener("click", () => {
      state.history = [];
      state.studiedSet.clear();
      state.wrongSet.clear();
      saveJson(STORAGE_KEYS.history, []);
      saveJson(STORAGE_KEYS.studied, []);
      saveJson(STORAGE_KEYS.wrongIds, []);
      renderHistoryTab();
    });

    // Keyboard shortcuts during single-question quiz mode
    document.addEventListener("keydown", (e) => {
      if (state.activeTab !== "quiz" || !state.quiz || state.quiz.viewAll) return;
      if (!document.getElementById("confirmModal").hidden) return;
      const tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;

      const k = e.key.toLowerCase();
      const optMap = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
      if (k in optMap) {
        state.quiz.answers[state.quiz.currentIdx] = optMap[k];
        saveJson(STORAGE_KEYS.activeQuiz, state.quiz);
        renderActiveQuiz();
      } else if (e.key === "ArrowLeft" && state.quiz.currentIdx > 0) {
        state.quiz.currentIdx -= 1;
        saveJson(STORAGE_KEYS.activeQuiz, state.quiz);
        renderActiveQuiz();
      } else if (e.key === "ArrowRight" && state.quiz.currentIdx < state.quiz.items.length - 1) {
        state.quiz.currentIdx += 1;
        saveJson(STORAGE_KEYS.activeQuiz, state.quiz);
        renderActiveQuiz();
      }
    });
  }

  function init() {
    initTheme();
    updateHeaderStats();
    bindEvents();
    renderStudyTab();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
