(() => {
  const STORAGE_KEY = "trip_2026_bj_cl_im_v1";
  const data = window.TRIP_DATA;

  const defaultState = {
    theme: "light",
    doneIds: [],
    notes: {},
    checklist: data.defaultChecklist
  };

  let state = loadState();
  let activeView = "timeline";
  let selectedCategory = "全部";
  let selectedRegion = "all";
  let hideDone = false;
  let searchQuery = "";
  let editingNoteId = null;

  const categories = ["全部", "飛機", "高鐵", "交通", "酒店", "行程", "滑雪", "活動"];

  // DOM Elements
  const themeToggle = document.getElementById("themeToggle");
  const exportBtn = document.getElementById("exportBtn");
  const progressStat = document.getElementById("progressStat");
  const routeNodes = document.querySelectorAll(".route-node");
  const resetRegionBtn = document.getElementById("resetRegionBtn");
  const viewTabs = document.querySelectorAll(".view-tab");
  const viewSections = document.querySelectorAll(".view-section");
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const categoryChipsEl = document.getElementById("categoryChips");
  const hideDoneToggle = document.getElementById("hideDoneToggle");
  const timelineListEl = document.getElementById("timelineList");
  const openMapModalBtn = document.getElementById("openMapModalBtn");
  const zoomMapBtn = document.getElementById("zoomMapBtn");
  const trailMapFrame = document.getElementById("trailMapFrame");
  const mapModal = document.getElementById("mapModal");
  const mapModalBackdrop = document.getElementById("mapModalBackdrop");
  const closeMapModalBtn = document.getElementById("closeMapModalBtn");
  const transitSummaryListEl = document.getElementById("transitSummaryList");
  const hotelSummaryListEl = document.getElementById("hotelSummaryList");
  const checklistGroupsEl = document.getElementById("checklistGroups");
  const checklistProgressText = document.getElementById("checklistProgressText");
  const addChecklistForm = document.getElementById("addChecklistForm");
  const resetChecklistBtn = document.getElementById("resetChecklistBtn");
  const toastEl = document.getElementById("toast");

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme || "light",
        doneIds: Array.isArray(parsed.doneIds) ? parsed.doneIds : [],
        notes: parsed.notes || {},
        checklist: Array.isArray(parsed.checklist) ? parsed.checklist : structuredClone(data.defaultChecklist)
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    themeToggle.querySelector(".theme-icon").textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function getTotalItemsCount() {
    return data.days.reduce((sum, d) => sum + d.items.length, 0);
  }

  function updateProgress() {
    const total = getTotalItemsCount();
    const done = state.doneIds.length;
    progressStat.textContent = `${done} / ${total}`;
  }

  function renderCategoryChips() {
    categoryChipsEl.innerHTML = categories
      .map(
        cat => `
      <button class="cat-chip ${selectedCategory === cat ? "active" : ""}" data-cat="${cat}">
        ${cat}
      </button>`
      )
      .join("");
  }

  function itemMatchesFilters(item, day) {
    if (selectedCategory !== "全部" && item.category !== selectedCategory) return false;
    if (selectedRegion !== "all" && !item.regions.includes(selectedRegion) && day.region !== selectedRegion) {
      return false;
    }
    if (hideDone && state.doneIds.includes(item.id)) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      const note = (state.notes[item.id] || "").toLowerCase();
      const haystack = [
        day.date,
        day.region,
        day.summary,
        item.category,
        item.title,
        item.subtitle,
        item.time,
        ...(item.tags || []),
        note
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  }

  function renderTimeline() {
    const filteredDays = data.days
      .map(d => ({
        ...d,
        filteredItems: d.items.filter(item => itemMatchesFilters(item, d))
      }))
      .filter(d => d.filteredItems.length > 0);

    if (filteredDays.length === 0) {
      timelineListEl.innerHTML = `
        <div class="empty-state">
          <p>找不到符合目前篩選條件的行程項目。</p>
        </div>`;
      return;
    }

    timelineListEl.innerHTML = filteredDays
      .map(
        day => `
      <article class="day-card">
        <div class="day-header">
          <div class="day-title-group">
            <span class="day-number-badge">Day ${day.dayNumber}</span>
            <h2 class="day-date-title">${day.date} (${day.weekday})</h2>
            <span class="day-region-tag">${day.region}</span>
          </div>
          <span class="day-summary-note">${day.summary}</span>
        </div>
        <div class="day-items">
          ${day.filteredItems.map(item => renderItemRow(item)).join("")}
        </div>
      </article>`
      )
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderItemRow(item) {
    const isDone = state.doneIds.includes(item.id);
    const note = state.notes[item.id] || "";
    const isEditing = editingNoteId === item.id;

    return `
      <div class="item-row ${isDone ? "done" : ""}" data-id="${item.id}">
        <input type="checkbox" class="item-check" data-action="toggle-done" data-id="${item.id}" ${isDone ? "checked" : ""} aria-label="標記完成" />
        <div class="item-time">${escapeHtml(item.time)}</div>
        <div class="cat-badge cat-${item.category}">${item.icon} ${item.category}</div>
        <div class="item-body">
          <div class="item-title">${escapeHtml(item.title)}</div>
          <div class="item-sub">${escapeHtml(item.subtitle)}</div>
          ${
            item.tags && item.tags.length
              ? `<div class="item-meta-pills">${item.tags.map(t => `<span class="meta-pill">${escapeHtml(t)}</span>`).join("")}</div>`
              : ""
          }
          ${note && !isEditing ? `<div class="item-note-display">📝 ${escapeHtml(note)}</div>` : ""}
          ${
            isEditing
              ? `<form class="note-editor" data-id="${item.id}">
                   <input type="text" value="${escapeHtml(note)}" placeholder="輸入航班號、車次、訂位代號或備忘..." autofocus />
                   <button type="submit" class="primary-btn">儲存</button>
                 </form>`
              : ""
          }
        </div>
        <div class="item-actions">
          <button class="note-btn" data-action="edit-note" data-id="${item.id}">
            ${note ? "編輯筆記" : "+ 筆記"}
          </button>
        </div>
      </div>`;
  }

  function renderTransitAndHotels() {
    const transitItems = [];
    data.days.forEach(day => {
      day.items.forEach(item => {
        if (["飛機", "高鐵", "交通"].includes(item.category)) {
          transitItems.push({ ...item, date: day.date, weekday: day.weekday });
        }
      });
    });

    transitSummaryListEl.innerHTML = transitItems
      .map(
        t => `
      <div class="summary-card">
        <div class="summary-card-top">
          <span class="cat-badge cat-${t.category}">${t.icon} ${t.category}</span>
          <span class="summary-card-meta">${t.date} (${t.weekday}) · ${escapeHtml(t.time)}</span>
        </div>
        <div class="summary-card-title">${escapeHtml(t.title)}</div>
        <div class="summary-card-meta">${escapeHtml(t.subtitle)}</div>
      </div>`
      )
      .join("");

    hotelSummaryListEl.innerHTML = data.hotelsSummary
      .map(
        h => `
      <div class="summary-card">
        <div class="summary-card-top">
          <span class="cat-badge cat-酒店">🏨 ${escapeHtml(h.city)}</span>
          <span class="summary-card-meta">${escapeHtml(h.dates)}</span>
        </div>
        <div class="summary-card-title">${escapeHtml(h.name)}</div>
        <div class="summary-card-meta">${escapeHtml(h.branch)}</div>
        <div class="summary-card-meta">💡 ${escapeHtml(h.note)}</div>
      </div>`
      )
      .join("");
  }

  function renderChecklist() {
    const total = state.checklist.length;
    const checkedCount = state.checklist.filter(c => c.checked).length;
    checklistProgressText.textContent = `${checkedCount} / ${total} 已備妥`;

    const groups = {};
    state.checklist.forEach(item => {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    });

    checklistGroupsEl.innerHTML = Object.entries(groups)
      .map(
        ([cat, items]) => `
      <div class="check-group">
        <h3>${escapeHtml(cat)} (${items.filter(i => i.checked).length}/${items.length})</h3>
        ${items
          .map(
            item => `
          <div class="check-item ${item.checked ? "checked" : ""}">
            <label>
              <input type="checkbox" data-check-id="${item.id}" ${item.checked ? "checked" : ""} />
              <span>${escapeHtml(item.text)}</span>
            </label>
            <button class="delete-check-btn" data-delete-check="${item.id}" title="刪除項目">✕</button>
          </div>`
          )
          .join("")}
      </div>`
      )
      .join("");
  }

  function renderAll() {
    applyTheme();
    updateProgress();
    renderCategoryChips();
    renderTimeline();
    renderTransitAndHotels();
    renderChecklist();
  }

  // Event Listeners
  themeToggle.addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    saveState();
    applyTheme();
  });

  exportBtn.addEventListener("click", () => {
    const payload = {
      trip: data.title,
      exportedAt: new Date().toISOString(),
      doneIds: state.doneIds,
      notes: state.notes,
      checklist: state.checklist
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "beijing-chongli-innermongolia-2026.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("已匯出行程備份檔 (JSON)");
  });

  routeNodes.forEach(node => {
    node.addEventListener("click", () => {
      const region = node.dataset.region;
      if (selectedRegion === region) {
        selectedRegion = "all";
      } else {
        selectedRegion = region;
      }
      routeNodes.forEach(n => n.classList.toggle("active", n.dataset.region === selectedRegion));
      resetRegionBtn.classList.toggle("hidden", selectedRegion === "all");

      // Switch to timeline view if on another tab
      if (activeView !== "timeline") {
        switchView("timeline");
      }
      renderTimeline();
    });
  });

  resetRegionBtn.addEventListener("click", () => {
    selectedRegion = "all";
    routeNodes.forEach(n => n.classList.remove("active"));
    resetRegionBtn.classList.add("hidden");
    renderTimeline();
  });

  function switchView(viewName) {
    activeView = viewName;
    viewTabs.forEach(t => t.classList.toggle("active", t.dataset.view === viewName));
    viewSections.forEach(s => s.classList.toggle("active", s.id === `view-${viewName}`));
  }

  viewTabs.forEach(tab => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });

  searchInput.addEventListener("input", e => {
    searchQuery = e.target.value;
    clearSearchBtn.classList.toggle("hidden", !searchQuery);
    if (activeView !== "timeline") switchView("timeline");
    renderTimeline();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    renderTimeline();
  });

  categoryChipsEl.addEventListener("click", e => {
    const btn = e.target.closest(".cat-chip");
    if (!btn) return;
    selectedCategory = btn.dataset.cat;
    renderCategoryChips();
    renderTimeline();
  });

  function openMapModal() {
    mapModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeMapModal() {
    mapModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  openMapModalBtn.addEventListener("click", openMapModal);
  zoomMapBtn.addEventListener("click", openMapModal);
  trailMapFrame.addEventListener("click", openMapModal);
  closeMapModalBtn.addEventListener("click", closeMapModal);
  mapModalBackdrop.addEventListener("click", closeMapModal);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !mapModal.classList.contains("hidden")) {
      closeMapModal();
    }
  });

  hideDoneToggle.addEventListener("change", e => {
    hideDone = e.target.checked;
    renderTimeline();
  });

  timelineListEl.addEventListener("change", e => {
    if (e.target.dataset.action === "toggle-done") {
      const id = e.target.dataset.id;
      if (e.target.checked) {
        if (!state.doneIds.includes(id)) state.doneIds.push(id);
      } else {
        state.doneIds = state.doneIds.filter(x => x !== id);
      }
      saveState();
      updateProgress();
      renderTimeline();
    }
  });

  timelineListEl.addEventListener("click", e => {
    const btn = e.target.closest("[data-action='edit-note']");
    if (!btn) return;
    const id = btn.dataset.id;
    editingNoteId = editingNoteId === id ? null : id;
    renderTimeline();
  });

  timelineListEl.addEventListener("submit", e => {
    const form = e.target.closest(".note-editor");
    if (!form) return;
    e.preventDefault();
    const id = form.dataset.id;
    const val = form.querySelector("input").value.trim();
    if (val) {
      state.notes[id] = val;
    } else {
      delete state.notes[id];
    }
    editingNoteId = null;
    saveState();
    renderTimeline();
    showToast("已儲存行程筆記");
  });

  addChecklistForm.addEventListener("submit", e => {
    e.preventDefault();
    const cat = document.getElementById("newCheckCat").value;
    const textInput = document.getElementById("newCheckText");
    const text = textInput.value.trim();
    if (!text) return;

    state.checklist.push({
      id: `custom-${Date.now()}`,
      category: cat,
      text,
      checked: false
    });
    textInput.value = "";
    saveState();
    renderChecklist();
    showToast("已新增準備項目");
  });

  checklistGroupsEl.addEventListener("change", e => {
    const id = e.target.dataset.checkId;
    if (!id) return;
    const item = state.checklist.find(c => c.id === id);
    if (item) {
      item.checked = e.target.checked;
      saveState();
      renderChecklist();
    }
  });

  checklistGroupsEl.addEventListener("click", e => {
    const id = e.target.dataset.deleteCheck;
    if (!id) return;
    state.checklist = state.checklist.filter(c => c.id !== id);
    saveState();
    renderChecklist();
  });

  resetChecklistBtn.addEventListener("click", () => {
    state.checklist = structuredClone(data.defaultChecklist);
    saveState();
    renderChecklist();
    showToast("已重設為預設清單");
  });

  renderAll();
})();
