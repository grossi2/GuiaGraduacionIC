/**
 * ============================================================================
 * Lógica interactiva — Guía de Trabajo de Graduación (IC · FACET – UNT)
 * Sin dependencias externas ni paso de compilación.
 * ============================================================================
 */

(function () {
  'use strict';

  const DATA = window.GUIA_DATA;
  if (!DATA) return;

  const STORAGE_KEYS = {
    theme: 'guia_tg_ic_theme',
    checks: 'guia_tg_ic_checks_v1',
    activeStage: 'guia_tg_ic_active_stage',
    activeTab: 'guia_tg_ic_active_tab',
    autofill: 'guia_tg_ic_autofill_v1',
  };

  const VALID_TABS = [
    'resumen',
    'roadmap',
    'documentacion',
    'excepciones',
    'formato',
    'plantillas',
    'defensas',
    'pps',
    'titulo',
  ];

  let state = {
    activeTab: getInitialTab(),
    activeStageId: localStorage.getItem(STORAGE_KEYS.activeStage) || DATA.stages[0].id,
    checks: loadJson(STORAGE_KEYS.checks, {}),
    exceptionCategory: 'Todos',
    defenseFilter: 'Todas',
    wizardStepId: DATA.wizard[0].id,
    wizardHistory: [],
    quickFocusIdx: 0,
    quickAutoPlay: true,
    autofill: loadJson(STORAGE_KEYS.autofill, {
      alumno: '',
      cx: '',
      titulo: '',
      tutor: '',
    }),
  };

  let toastTimer = null;
  let quickSpotlightTimer = null;

  function getInitialTab() {
    const hash = (window.location.hash || '').replace('#', '').trim();
    if (VALID_TABS.includes(hash)) return hash;
    const saved = localStorage.getItem(STORAGE_KEYS.activeTab);
    if (VALID_TABS.includes(saved)) return saved;
    return 'resumen';
  }

  /* ------------------------------------------------------------------------
     Utilidades
     ------------------------------------------------------------------------ */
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
    } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function showToast(message) {
    const el = document.getElementById('toastNotification');
    if (!el) return;
    el.textContent = message;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add('hidden');
    }, 2200);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }

  function getOfficialUrl(urlKey) {
    return (DATA.site.officialLinks && DATA.site.officialLinks[urlKey]) || '#';
  }

  function formatDateAr(dateObj) {
    const d = String(dateObj.getDate()).padStart(2, '0');
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const y = dateObj.getFullYear();
    return `${d}/${m}/${y}`;
  }

  function formatDateLongAr(dateObj) {
    const meses = [
      'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
      'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
    ];
    return `${dateObj.getDate()} de ${meses[dateObj.getMonth()]} de ${dateObj.getFullYear()}`;
  }

  function parseLocalDate(yyyyMmDd) {
    if (!yyyyMmDd) return null;
    const parts = yyyyMmDd.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function addDays(dateObj, days) {
    const d = new Date(dateObj.getTime());
    d.setDate(d.getDate() + days);
    return d;
  }

  function addMonths(dateObj, months) {
    const d = new Date(dateObj.getTime());
    const targetMonth = d.getMonth() + months;
    d.setMonth(targetMonth);
    return d;
  }

  function subtractBusinessDays(dateObj, businessDays) {
    const d = new Date(dateObj.getTime());
    let remaining = businessDays;
    while (remaining > 0) {
      d.setDate(d.getDate() - 1);
      const day = d.getDay();
      if (day !== 0 && day !== 6) {
        remaining -= 1;
      }
    }
    return d;
  }

  /* ------------------------------------------------------------------------
     Tema Claro / Oscuro (claro por defecto)
     ------------------------------------------------------------------------ */
  function initTheme() {
    const btn = document.getElementById('themeToggleBtn');
    const icon = document.getElementById('themeIcon');

    function syncIcon() {
      const isDark = document.documentElement.classList.contains('dark');
      if (icon) icon.textContent = isDark ? '☀️' : '🌙';
    }

    syncIcon();
    if (btn) {
      btn.addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
        syncIcon();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Sistema de Pestañas (Tabs)
     ------------------------------------------------------------------------ */
  function switchTab(tabId, scrollTop = true) {
    if (!VALID_TABS.includes(tabId)) return;
    state.activeTab = tabId;
    localStorage.setItem(STORAGE_KEYS.activeTab, tabId);

    document.querySelectorAll('[data-tab-panel]').forEach((panel) => {
      if (panel.dataset.tabPanel === tabId) {
        panel.classList.remove('hidden');
      } else {
        panel.classList.add('hidden');
      }
    });

    document.querySelectorAll('#mainTabsNav .tab-btn').forEach((btn) => {
      const isActive = btn.dataset.tab === tabId;
      const isPps = btn.dataset.tab === 'pps';
      const isTitulo = btn.dataset.tab === 'titulo';
      const isDocs = btn.dataset.tab === 'documentacion';
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      if (isActive) {
        const activeCls = isPps
          ? 'bg-teal-600 text-white border-teal-600 shadow-sm ring-2 ring-teal-500/30'
          : isTitulo
          ? 'bg-amber-600 text-white border-amber-600 shadow-sm ring-2 ring-amber-500/30'
          : isDocs
          ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm ring-2 ring-indigo-500/30'
          : 'bg-facet-600 text-white border-facet-600 shadow-sm ring-2 ring-facet-500/30';
        btn.className = `tab-btn px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer flex items-center gap-1.5 ${activeCls}`;
      } else {
        const idleCls = isPps
          ? 'bg-teal-100 dark:bg-teal-950/60 text-teal-900 dark:text-teal-200 border-teal-300 dark:border-teal-800 hover:bg-teal-200/80 dark:hover:bg-teal-900/70'
          : isTitulo
          ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-800 hover:bg-amber-200/80 dark:hover:bg-amber-900/70'
          : isDocs
          ? 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-200 border-indigo-300 dark:border-indigo-800 hover:bg-indigo-200/80 dark:hover:bg-indigo-900/70'
          : 'bg-facet-100/85 dark:bg-facet-900/45 text-facet-800 dark:text-facet-200 border-facet-200 dark:border-facet-800 hover:bg-facet-200/75 dark:hover:bg-facet-800/70';
        btn.className = `tab-btn px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer flex items-center gap-1.5 ${idleCls}`;
      }
    });

    document.body.classList.remove(
      'bg-slate-50', 'dark:bg-slate-950',
      'bg-teal-50', 'dark:bg-teal-950',
      'bg-amber-50', 'dark:bg-amber-950',
      'bg-indigo-50', 'dark:bg-indigo-950'
    );
    if (tabId === 'pps') {
      document.body.classList.add('bg-teal-50', 'dark:bg-teal-950');
    } else if (tabId === 'titulo') {
      document.body.classList.add('bg-amber-50', 'dark:bg-amber-950');
    } else if (tabId === 'documentacion') {
      document.body.classList.add('bg-indigo-50', 'dark:bg-indigo-950');
    } else {
      document.body.classList.add('bg-slate-50', 'dark:bg-slate-950');
    }

    if (tabId === 'resumen' && state.quickAutoPlay) {
      startQuickSpotlight();
    } else {
      stopQuickSpotlight();
    }

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function initTabs() {
    document.querySelectorAll('#mainTabsNav .tab-btn, .tab-nav-trigger').forEach((el) => {
      el.addEventListener('click', () => {
        if (el.dataset.tab) switchTab(el.dataset.tab, true);
      });
    });

    window.addEventListener('hashchange', () => {
      const hash = (window.location.hash || '').replace('#', '').trim();
      if (VALID_TABS.includes(hash) && hash !== state.activeTab) {
        switchTab(hash, true);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Enlaces oficiales y avisos
     ------------------------------------------------------------------------ */
  function initStaticLinks() {
    const regUrl = getOfficialUrl('reglamento');
    const map = [
      ['footerLinkReglamento', regUrl],
      ['footerLinkReglamentos', getOfficialUrl('seccionReglamentos')],
      ['footerLinkModelos', getOfficialUrl('modelos')],
      ['footerLinkAutoridades', getOfficialUrl('autoridades')],
      ['footerLinkDocentes', getOfficialUrl('docentes')],
      ['defensesPlaylistLink', getOfficialUrl('youtubePlaylist')],
    ];
    map.forEach(([id, url]) => {
      const el = document.getElementById(id);
      if (el) el.href = url;
    });

    const footerDisc = document.getElementById('footerDisclaimerText');
    if (footerDisc) footerDisc.textContent = DATA.site.disclaimerFull;
  }

  /* ------------------------------------------------------------------------
     Progreso global y por etapa (localStorage)
     ------------------------------------------------------------------------ */
  function getStageProgress(stage) {
    const total = stage.checklist.length;
    const done = stage.checklist.filter((item) => Boolean(state.checks[item.id])).length;
    return { done, total, complete: total > 0 && done === total };
  }

  function updateOverallProgress() {
    const allStageItems = DATA.stages.flatMap((s) => s.checklist);
    const total = allStageItems.length;
    const done = allStageItems.filter((item) => Boolean(state.checks[item.id])).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    const pctEl = document.getElementById('overallProgressPct');
    const barEl = document.getElementById('overallProgressBar');
    const txtEl = document.getElementById('overallProgressText');
    const statusEl = document.getElementById('ingeniarizacionStatusLabel');
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (barEl) barEl.style.width = `${pct}%`;
    if (txtEl) txtEl.textContent = `${done} de ${total} pasos completados (guardado en este dispositivo).`;

    if (statusEl) {
      if (pct === 0) statusEl.textContent = '🎯 ¡Listo para arrancar!';
      else if (pct < 30) statusEl.textContent = '🚀 ¡Buen arranque!';
      else if (pct < 60) statusEl.textContent = '💻 ¡En pleno desarrollo!';
      else if (pct < 90) statusEl.textContent = '🔥 ¡Ya se ve la meta!';
      else if (pct < 100) statusEl.textContent = '📣 ¡Últimos pasos antes de festejar!';
      else statusEl.textContent = '🎓 ¡100% Ingenierizado/a! ¡A festejar! 🎉';
    }

    renderHeroMilestones();

    const fmtTotal = DATA.formatChecklist.length;
    const fmtDone = DATA.formatChecklist.filter((f) => Boolean(state.checks[f.id])).length;
    const fmtBadge = document.getElementById('formatProgressBadge');
    if (fmtBadge) fmtBadge.textContent = `${fmtDone} / ${fmtTotal} verificados`;
  }

  function renderHeroMilestones() {
    const box = document.getElementById('heroMilestonesBar');
    if (!box) return;
    const icons = ['💡', '📝', '✅', '🗣️', '📄', '📅', '🎓'];
    box.innerHTML = DATA.stages
      .map((st, idx) => {
        const prog = getStageProgress(st);
        const cls = prog.complete
          ? 'bg-emerald-400/30 border-emerald-300/70 text-white scale-105'
          : st.id === state.activeStageId
          ? 'bg-white/25 border-white/60 text-white'
          : 'bg-black/15 border-white/10 text-blue-200/80 hover:bg-white/15';
        return `
          <button
            type="button"
            data-milestone-stage="${st.id}"
            title="Etapa ${st.number}: ${escapeHtml(st.shortTitle)} (${prog.done}/${prog.total})"
            class="hero-milestone-btn py-1 rounded-lg border transition flex flex-col items-center justify-center cursor-pointer ${cls}"
          >
            <span class="text-sm leading-none">${icons[idx] || '•'}</span>
            <span class="text-[9px] font-bold mt-0.5">${prog.complete ? '✓' : 'E' + st.number}</span>
          </button>
        `;
      })
      .join('');

    box.querySelectorAll('.hero-milestone-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectStage(btn.dataset.milestoneStage, true);
      });
    });
  }

  function renderQuickSpotlightBar() {
    const bar = document.getElementById('quickSpotlightBar');
    if (!bar || !DATA.quickOverview) return;
    const item = DATA.quickOverview[state.quickFocusIdx] || DATA.quickOverview[0];
    const total = DATA.quickOverview.length;
    const pct = Math.round(((state.quickFocusIdx + 1) / total) * 100);

    bar.innerHTML = `
      <div class="flex items-center gap-3 min-w-0 flex-1">
        <div class="w-11 h-11 rounded-2xl bg-facet-50 dark:bg-facet-900/60 border border-facet-200 dark:border-facet-700 flex items-center justify-center text-2xl shrink-0">
          ${item.icon}
        </div>
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-2">
            <span class="text-[11px] font-extrabold uppercase tracking-wider text-facet-600 dark:text-facet-400">Paso ${item.step} de ${total}</span>
            <div class="hidden sm:block flex-1 max-w-[160px] h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div class="h-full bg-facet-500 rounded-full transition-all duration-300" style="width: ${pct}%"></div>
            </div>
          </div>
          <div class="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white truncate">
            ${escapeHtml(item.title)}
          </div>
          <div class="text-xs text-slate-600 dark:text-slate-300 truncate">
            ${escapeHtml(item.desc)}
          </div>
        </div>
      </div>
      <button type="button" id="quickSpotlightGoBtn" class="px-3.5 py-2 rounded-xl bg-facet-500 hover:bg-facet-600 text-white text-xs font-bold shadow-sm transition shrink-0 cursor-pointer">
        Ver detalle →
      </button>
    `;

    const goBtn = document.getElementById('quickSpotlightGoBtn');
    if (goBtn) {
      goBtn.addEventListener('click', () => {
        selectStage(item.stageId, true);
      });
    }
  }

  function startQuickSpotlight() {
    stopQuickSpotlight();
    if (!state.quickAutoPlay || state.activeTab !== 'resumen') return;
    quickSpotlightTimer = setInterval(() => {
      if (!DATA.quickOverview || DATA.quickOverview.length === 0) return;
      state.quickFocusIdx = (state.quickFocusIdx + 1) % DATA.quickOverview.length;
      renderQuickOverview();
    }, 2200);
  }

  function stopQuickSpotlight() {
    if (quickSpotlightTimer) {
      clearInterval(quickSpotlightTimer);
      quickSpotlightTimer = null;
    }
  }

  function initQuickSpotlightControls() {
    const prevBtn = document.getElementById('quickPrevBtn');
    const nextBtn = document.getElementById('quickNextBtn');
    const playBtn = document.getElementById('quickPlayPauseBtn');

    function syncPlayBtn() {
      if (!playBtn) return;
      playBtn.textContent = state.quickAutoPlay ? '⏸️ Pausar' : '▶️ Reanudar';
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const len = DATA.quickOverview.length;
        state.quickFocusIdx = (state.quickFocusIdx - 1 + len) % len;
        renderQuickOverview();
        if (state.quickAutoPlay) startQuickSpotlight();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const len = DATA.quickOverview.length;
        state.quickFocusIdx = (state.quickFocusIdx + 1) % len;
        renderQuickOverview();
        if (state.quickAutoPlay) startQuickSpotlight();
      });
    }
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        state.quickAutoPlay = !state.quickAutoPlay;
        syncPlayBtn();
        if (state.quickAutoPlay) startQuickSpotlight();
        else stopQuickSpotlight();
      });
    }
    syncPlayBtn();
  }

  function renderQuickOverview() {
    const grid = document.getElementById('quickOverviewGrid');
    if (!grid || !DATA.quickOverview) return;

    renderQuickSpotlightBar();

    grid.innerHTML = DATA.quickOverview
      .map((item, idx) => {
        const stage = DATA.stages.find((s) => s.id === item.stageId);
        const prog = stage ? getStageProgress(stage) : { complete: false };
        const isFinal = item.step === DATA.quickOverview.length;
        const isFocused = idx === state.quickFocusIdx;

        const cardCls = isFocused
          ? 'bg-facet-50 dark:bg-facet-900/50 border-facet-500 ring-2 ring-facet-500/40 shadow-md -translate-y-1 scale-[1.03] z-10'
          : isFinal
          ? 'bg-gradient-to-br from-emerald-50 to-amber-50 dark:from-emerald-950/50 dark:to-amber-950/30 border-emerald-300 dark:border-emerald-700 hover:border-emerald-500'
          : prog.complete
          ? 'bg-emerald-50/50 dark:bg-emerald-950/25 border-emerald-300 dark:border-emerald-800 hover:border-emerald-500'
          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-facet-400';

        return `
          <button
            type="button"
            data-quick-stage="${item.stageId}"
            data-quick-idx="${idx}"
            class="quick-overview-btn group relative text-left p-3.5 rounded-2xl border ${cardCls} transition-all duration-300 flex flex-col justify-between gap-2 cursor-pointer"
          >
            <div class="flex items-center justify-between gap-1">
              <span class="w-6 h-6 rounded-full text-[11px] font-extrabold flex items-center justify-center ${
                isFocused
                  ? 'bg-facet-500 text-white'
                  : prog.complete
                  ? 'bg-emerald-500 text-white'
                  : isFinal
                  ? 'bg-amber-400 text-slate-900'
                  : 'bg-facet-50 dark:bg-facet-900/70 text-facet-700 dark:text-facet-200'
              }">
                ${prog.complete ? '✓' : item.step}
              </span>
              <span class="text-2xl leading-none select-none transition-transform ${isFocused ? 'scale-110' : 'group-hover:scale-110'}" aria-hidden="true">${item.icon}</span>
            </div>
            <div class="space-y-1">
              <h3 class="text-xs font-extrabold text-slate-900 dark:text-white leading-snug">
                ${escapeHtml(item.title)}
              </h3>
              <p class="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                ${escapeHtml(item.desc)}
              </p>
            </div>
          </button>
        `;
      })
      .join('');

    grid.querySelectorAll('.quick-overview-btn').forEach((btn) => {
      btn.addEventListener('mouseenter', () => {
        stopQuickSpotlight();
        state.quickFocusIdx = Number(btn.dataset.quickIdx);
        renderQuickSpotlightBar();
        grid.querySelectorAll('.quick-overview-btn').forEach((b, i) => {
          b.classList.toggle('ring-2', i === state.quickFocusIdx);
          b.classList.toggle('ring-facet-500/40', i === state.quickFocusIdx);
          b.classList.toggle('border-facet-500', i === state.quickFocusIdx);
        });
      });
      btn.addEventListener('mouseleave', () => {
        if (state.quickAutoPlay) startQuickSpotlight();
      });
      btn.addEventListener('click', () => {
        selectStage(btn.dataset.quickStage, true);
      });
    });
  }

  function toggleCheckItem(itemId) {
    state.checks[itemId] = !state.checks[itemId];
    if (!state.checks[itemId]) delete state.checks[itemId];
    saveJson(STORAGE_KEYS.checks, state.checks);
    updateOverallProgress();
    renderQuickOverview();
    renderRoadmapStepper();
  }

  /* ------------------------------------------------------------------------
     Hoja de Ruta Visual (Stepper + Detalle de Etapa)
     ------------------------------------------------------------------------ */
  function selectStage(stageId, switchToRoadmapTab = false) {
    const exists = DATA.stages.some((s) => s.id === stageId);
    if (!exists) return;
    state.activeStageId = stageId;
    localStorage.setItem(STORAGE_KEYS.activeStage, stageId);
    renderHeroMilestones();
    renderQuickOverview();
    renderRoadmapStepper();
    renderStageDetail();
    if (switchToRoadmapTab) {
      switchTab('roadmap', true);
    }
  }

  function renderRoadmapStepper() {
    const container = document.getElementById('roadmapStepper');
    if (!container) return;

    container.innerHTML = DATA.stages
      .map((stage) => {
        const isActive = stage.id === state.activeStageId;
        const prog = getStageProgress(stage);

        let cardCls =
          'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-facet-300 dark:hover:border-facet-600';
        let badgeCls =
          'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300';

        if (isActive) {
          cardCls =
            'bg-facet-50 dark:bg-facet-900/40 border-facet-500 ring-2 ring-facet-500/25 shadow-sm';
          badgeCls = 'bg-facet-500 text-white';
        } else if (prog.complete) {
          cardCls =
            'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800';
          badgeCls = 'bg-emerald-500 text-white';
        }

        return `
          <button
            type="button"
            data-stage-id="${stage.id}"
            class="stage-step-btn flex-1 min-w-[104px] text-left p-3 rounded-2xl border transition flex flex-col justify-between gap-2 cursor-pointer ${cardCls}"
          >
            <div class="flex items-center justify-between gap-1">
              <span class="w-7 h-7 rounded-xl text-xs font-extrabold flex items-center justify-center ${badgeCls}">
                ${prog.complete ? '✓' : stage.number}
              </span>
              <span class="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 truncate max-w-[74px]">
                ${escapeHtml(stage.anexo)}
              </span>
            </div>
            <div>
              <div class="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                ${escapeHtml(stage.shortTitle)}
              </div>
              <div class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                ${prog.done}/${prog.total} pasos
              </div>
            </div>
          </button>
        `;
      })
      .join('');

    container.querySelectorAll('.stage-step-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectStage(btn.dataset.stageId, false);
      });
    });
  }

  function renderStageDetail() {
    const panel = document.getElementById('stageDetailPanel');
    if (!panel) return;

    const idx = DATA.stages.findIndex((s) => s.id === state.activeStageId);
    const stage = DATA.stages[idx] || DATA.stages[0];
    const prevStage = idx > 0 ? DATA.stages[idx - 1] : null;
    const nextStage = idx < DATA.stages.length - 1 ? DATA.stages[idx + 1] : null;

    const linksHtml = (stage.links || [])
      .map(
        (lnk) => `
        <a href="${escapeHtml(getOfficialUrl(lnk.urlKey))}" target="_blank" rel="noopener noreferrer"
           class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-facet-50 dark:bg-facet-900/50 hover:bg-facet-100 dark:hover:bg-facet-800 text-facet-700 dark:text-facet-200 border border-facet-200 dark:border-facet-700 text-xs font-bold transition">
          <span>📄</span>
          <span>${escapeHtml(lnk.label)}</span>
          <span class="opacity-70">↗</span>
        </a>
      `
      )
      .join('');

    const checklistHtml = stage.checklist
      .map((item) => {
        const checked = Boolean(state.checks[item.id]);
        return `
          <label class="flex items-start gap-3 p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition cursor-pointer">
            <input
              type="checkbox"
              data-check-id="${item.id}"
              class="custom-check stage-check-input mt-0.5 w-4 h-4 rounded accent-facet-500 cursor-pointer shrink-0"
              ${checked ? 'checked' : ''}
            />
            <span class="text-sm text-slate-700 dark:text-slate-200 leading-snug">${escapeHtml(item.text)}</span>
          </label>
        `;
      })
      .join('');

    panel.innerHTML = `
      <div class="stage-panel-enter space-y-6">
        <!-- Cabecera de la etapa -->
        <div class="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
          <div class="space-y-1.5 max-w-3xl">
            <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span class="px-2.5 py-1 rounded-lg bg-facet-500 text-white">Etapa ${stage.number} de ${DATA.stages.length}</span>
              <span class="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200">⏱ ${escapeHtml(stage.plazoBadge)}</span>
              <span class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${escapeHtml(stage.articulos)}</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white pt-1">
              ${escapeHtml(stage.title)}
            </h3>
            <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              ${escapeHtml(stage.summary)}
            </p>
          </div>
        </div>

        <!-- Responsables: ¿Quién hace qué? -->
        <div class="space-y-3">
          <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            ¿Quién hace qué en esta etapa?
          </h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div class="rounded-2xl p-4 bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/60 space-y-2.5">
              <div class="flex items-center gap-2 text-sm font-extrabold text-blue-900 dark:text-blue-200">
                <span>👨‍💻</span>
                <span>Alumno / Grupo</span>
              </div>
              <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
                ${stage.responsables.alumno.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
              </ul>
            </div>

            <div class="rounded-2xl p-4 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-900/60 space-y-2.5">
              <div class="flex items-center gap-2 text-sm font-extrabold text-emerald-900 dark:text-emerald-200">
                <span>🧑‍🏫</span>
                <span>Tutor</span>
              </div>
              <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
                ${stage.responsables.tutor.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
              </ul>
            </div>

            <div class="rounded-2xl p-4 bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-900/60 space-y-2.5">
              <div class="flex items-center gap-2 text-sm font-extrabold text-rose-900 dark:text-rose-200">
                <span>⚖️</span>
                <span>Jurado (3 docentes)</span>
              </div>
              <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
                ${(stage.responsables.jurado || ['No interviene en esta etapa.']).map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
              </ul>
            </div>

            <div class="rounded-2xl p-4 bg-purple-50/70 dark:bg-purple-950/30 border border-purple-200/80 dark:border-purple-900/60 space-y-2.5">
              <div class="flex items-center gap-2 text-sm font-extrabold text-purple-900 dark:text-purple-200">
                <span>🏛️</span>
                <span>Facultad / Comisión</span>
              </div>
              <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
                ${stage.responsables.institucional.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>

        <!-- Checklist + Entregables -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-7 space-y-3">
            <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Checklist accionable (se guarda en tu navegador)
            </h4>
            <div class="space-y-2">
              ${checklistHtml}
            </div>
          </div>

          <div class="lg:col-span-5 space-y-4">
            <div class="rounded-2xl p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2">
              <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                📦 Qué se presenta / genera acá
              </h4>
              <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
                ${stage.entregables.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}
              </ul>
            </div>

            <div class="rounded-2xl p-4 bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 space-y-2">
              <h4 class="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                💡 Consejos clave
              </h4>
              <ul class="space-y-1.5 text-xs sm:text-sm text-amber-950 dark:text-amber-100 list-disc pl-4">
                ${stage.tips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>

        <!-- Enlaces oficiales de la etapa + Navegación Anterior / Siguiente -->
        <div class="pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div class="flex flex-wrap items-center gap-2">
            ${linksHtml}
          </div>

          <div class="flex items-center gap-2 ml-auto">
            ${
              prevStage
                ? `<button type="button" data-nav-stage="${prevStage.id}" class="stage-nav-btn px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition cursor-pointer">← Etapa ${prevStage.number}</button>`
                : ''
            }
            ${
              nextStage
                ? `<button type="button" data-nav-stage="${nextStage.id}" class="stage-nav-btn px-4 py-2 rounded-xl bg-facet-500 hover:bg-facet-600 text-white text-xs font-bold shadow-sm transition cursor-pointer">Siguiente: Etapa ${nextStage.number} →</button>`
                : ''
            }
          </div>
        </div>
      </div>
    `;

    panel.querySelectorAll('.stage-check-input').forEach((cb) => {
      cb.addEventListener('change', () => {
        toggleCheckItem(cb.dataset.checkId);
      });
    });

    panel.querySelectorAll('.stage-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectStage(btn.dataset.navStage, true);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Asistente interactivo "¿En qué etapa estoy?"
     ------------------------------------------------------------------------ */
  function initWizard() {
    const section = document.getElementById('wizardSection');
    const openBtn = document.getElementById('openWizardBtn');
    const closeBtn = document.getElementById('closeWizardBtn');

    if (openBtn && section) {
      openBtn.addEventListener('click', () => {
        state.wizardStepId = DATA.wizard[0].id;
        state.wizardHistory = [];
        section.classList.remove('hidden');
        renderWizardStep();
        section.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }

    if (closeBtn && section) {
      closeBtn.addEventListener('click', () => {
        section.classList.add('hidden');
      });
    }
  }

  function renderWizardStep() {
    const body = document.getElementById('wizardBody');
    if (!body) return;

    const q = DATA.wizard.find((item) => item.id === state.wizardStepId);
    if (!q) return;

    const stepNum = state.wizardHistory.length + 1;
    body.innerHTML = `
      <div class="space-y-4">
        <div class="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Pregunta ${stepNum} de ${DATA.wizard.length}
        </div>
        <p class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
          ${escapeHtml(q.question)}
        </p>
        <div class="flex flex-wrap items-center gap-3">
          <button type="button" id="wizYesBtn" class="px-5 py-2.5 rounded-xl bg-facet-500 hover:bg-facet-600 text-white font-bold text-sm shadow-sm transition cursor-pointer">
            Sí, ya lo hice
          </button>
          <button type="button" id="wizNoBtn" class="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-sm transition cursor-pointer">
            Todavía no
          </button>
          ${
            state.wizardHistory.length > 0
              ? `<button type="button" id="wizBackBtn" class="px-3 py-2 text-xs font-semibold text-slate-500 hover:text-facet-500 underline cursor-pointer">← Volver</button>`
              : ''
          }
        </div>
      </div>
    `;

    document.getElementById('wizYesBtn').addEventListener('click', () => {
      if (q.yesStage) {
        renderWizardResult(q.yesStage);
      } else if (q.yesNext) {
        state.wizardHistory.push(q.id);
        state.wizardStepId = q.yesNext;
        renderWizardStep();
      }
    });

    document.getElementById('wizNoBtn').addEventListener('click', () => {
      renderWizardResult(q.noStage);
    });

    const backBtn = document.getElementById('wizBackBtn');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        state.wizardStepId = state.wizardHistory.pop() || DATA.wizard[0].id;
        renderWizardStep();
      });
    }
  }

  function renderWizardResult(stageId) {
    const body = document.getElementById('wizardBody');
    const stage = DATA.stages.find((s) => s.id === stageId);
    if (!body || !stage) return;

    selectStage(stage.id, false);

    body.innerHTML = `
      <div class="rounded-2xl p-5 bg-facet-50 dark:bg-facet-900/40 border border-facet-200 dark:border-facet-700 space-y-3">
        <div class="text-xs font-extrabold uppercase tracking-wider text-facet-600 dark:text-facet-300">
          Resultado del diagnóstico
        </div>
        <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
          Estás en la Etapa ${stage.number}: ${escapeHtml(stage.title)}
        </h3>
        <p class="text-sm text-slate-600 dark:text-slate-300">
          ${escapeHtml(stage.summary)}
        </p>
        <div class="flex flex-wrap items-center gap-3 pt-1">
          <button type="button" id="wizGoStageBtn" class="px-5 py-2.5 rounded-xl bg-facet-500 hover:bg-facet-600 text-white font-bold text-sm shadow-sm transition cursor-pointer">
            Ir al paso a paso de la Etapa ${stage.number} ↓
          </button>
          <button type="button" id="wizRestartBtn" class="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 transition cursor-pointer">
            Volver a responder
          </button>
        </div>
      </div>
    `;

    document.getElementById('wizGoStageBtn').addEventListener('click', () => {
      document.getElementById('wizardSection').classList.add('hidden');
      selectStage(stage.id, true);
    });

    document.getElementById('wizRestartBtn').addEventListener('click', () => {
      state.wizardStepId = DATA.wizard[0].id;
      state.wizardHistory = [];
      renderWizardStep();
    });
  }

  /* ------------------------------------------------------------------------
     Calculadora de Plazos Reglamentarios
     ------------------------------------------------------------------------ */
  function initCalculator() {
    const approvalInput = document.getElementById('calcApprovalDate');
    const defenseInput = document.getElementById('calcDefenseDate');

    if (approvalInput) {
      approvalInput.addEventListener('change', () => renderApprovalCalc(approvalInput.value));
    }
    if (defenseInput) {
      defenseInput.addEventListener('change', () => renderDefenseCalc(defenseInput.value));
    }
  }

  function renderApprovalCalc(dateStr) {
    const out = document.getElementById('calcApprovalResults');
    if (!out) return;
    const base = parseLocalDate(dateStr);
    if (!base) {
      out.innerHTML = '<p class="text-xs text-slate-500 dark:text-slate-400 italic">Elegí una fecha arriba para ver tus vencimientos.</p>';
      return;
    }

    const oneYear = addMonths(base, 12);
    const maxExtension = addMonths(oneYear, 6);
    const idealSeminario = addDays(oneYear, -65);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffDays = Math.ceil((oneYear - today) / (1000 * 60 * 60 * 24));
    const statusBadge =
      diffDays >= 0
        ? `<span class="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 text-xs font-bold">Faltan ${diffDays} días</span>`
        : `<span class="px-2 py-0.5 rounded-md bg-rose-100 dark:bg-rose-900/50 text-rose-800 dark:text-rose-200 text-xs font-bold">Vencido hace ${Math.abs(diffDays)} días</span>`;

    out.innerHTML = `
      <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
        <div>
          <div class="text-xs font-semibold text-slate-500 dark:text-slate-400">Plazo máximo reglamentario (1 año)</div>
          <div class="text-base font-extrabold text-slate-900 dark:text-white">${formatDateAr(oneYear)}</div>
        </div>
        ${statusBadge}
      </div>
      <div class="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60">
        <div class="text-xs font-semibold text-amber-800 dark:text-amber-300">Tope sugerido para Seminario de Avance (≥ 60 días antes de pedir mesa)</div>
        <div class="text-sm font-extrabold text-amber-950 dark:text-amber-100">${formatDateAr(idealSeminario)}</div>
      </div>
      <div class="p-3 rounded-xl bg-purple-50/70 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900/60">
        <div class="text-xs font-semibold text-purple-800 dark:text-purple-300">Tope máximo con prórroga excepcional (+6 meses)</div>
        <div class="text-sm font-extrabold text-purple-950 dark:text-purple-100">${formatDateAr(maxExtension)}</div>
        <div class="text-[11px] text-purple-700 dark:text-purple-300 mt-0.5">Requiere nota fundamentada a la Comisión firmada por Tutor y Alumno (Punto 2.3.2).</div>
      </div>
    `;
  }

  function renderDefenseCalc(dateStr) {
    const out = document.getElementById('calcDefenseResults');
    if (!out) return;
    const def = parseLocalDate(dateStr);
    if (!def) {
      out.innerHTML = '<p class="text-xs text-slate-500 dark:text-slate-400 italic">Elegí una fecha tentativa de defensa para ver tus fechas límite previas.</p>';
      return;
    }

    const anexo4Limit = subtractBusinessDays(def, 3);
    const juradoDelivery = addDays(anexo4Limit, -15);
    const seminarioLimit = addDays(anexo4Limit, -60);

    out.innerHTML = `
      <div class="p-3 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60">
        <div class="text-xs font-semibold text-rose-800 dark:text-rose-300">Último día para presentar Anexo IV en Secretaría DEEC (mín. 3 días hábiles antes)</div>
        <div class="text-base font-extrabold text-rose-950 dark:text-rose-100">${formatDateAr(anexo4Limit)}</div>
        <div class="text-[11px] text-rose-700 dark:text-rose-300 mt-0.5">No contempla feriados locales: sumá margen si hay feriados esa semana.</div>
      </div>
      <div class="p-3 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60">
        <div class="text-xs font-semibold text-blue-800 dark:text-blue-300">Entregar Informe Final al Jurado a más tardar el (15 días corridos)</div>
        <div class="text-sm font-extrabold text-blue-950 dark:text-blue-100">${formatDateAr(juradoDelivery)}</div>
      </div>
      <div class="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60">
        <div class="text-xs font-semibold text-emerald-800 dark:text-emerald-300">Aprobar el Seminario de Avance (Anexo III) a más tardar el (60 días corridos antes)</div>
        <div class="text-sm font-extrabold text-emerald-950 dark:text-emerald-100">${formatDateAr(seminarioLimit)}</div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Documentación Oficial y Anexos
     ------------------------------------------------------------------------ */
  function renderDocuments() {
    const grid = document.getElementById('documentsGrid');
    if (!grid) return;

    grid.innerHTML = DATA.documents
      .map((doc) => {
        const url = getOfficialUrl(doc.urlKey);
        const borderCls = doc.highlight
          ? 'border-facet-500 ring-1 ring-facet-500/20 bg-facet-50/50 dark:bg-facet-900/30'
          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900';

        return `
          <a
            href="${escapeHtml(url)}"
            target="_blank"
            rel="noopener noreferrer"
            id="${doc.id}"
            class="group p-5 rounded-2xl border ${borderCls} hover:border-facet-500 hover:shadow-md transition flex flex-col justify-between gap-3"
          >
            <div class="space-y-2">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-bold px-2 py-0.5 rounded-md bg-facet-100 dark:bg-facet-900/70 text-facet-700 dark:text-facet-200">
                  ${escapeHtml(doc.badge)}
                </span>
                <span class="text-slate-400 group-hover:text-facet-500 transition text-sm font-bold">↗</span>
              </div>
              <h3 class="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-facet-600 dark:group-hover:text-facet-300 transition">
                ${escapeHtml(doc.title)}
              </h3>
              <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                ${escapeHtml(doc.description)}
              </p>
            </div>
            <div class="text-[11px] font-semibold text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
              ${escapeHtml(doc.format)}
            </div>
          </a>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     Excepciones y Casos Especiales
     ------------------------------------------------------------------------ */
  function renderExceptions() {
    const filterBox = document.getElementById('exceptionFilters');
    const listBox = document.getElementById('exceptionsList');
    if (!filterBox || !listBox) return;

    const categories = ['Todos', ...Array.from(new Set(DATA.exceptions.map((e) => e.category)))];

    filterBox.innerHTML = categories
      .map((cat) => {
        const active = cat === state.exceptionCategory;
        const cls = active
          ? 'bg-facet-500 text-white border-facet-500'
          : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-facet-400';
        return `<button type="button" data-exc-cat="${escapeHtml(cat)}" class="exc-filter-btn px-3 py-1 rounded-full text-xs font-bold border transition cursor-pointer ${cls}">${escapeHtml(cat)}</button>`;
      })
      .join('');

    filterBox.querySelectorAll('.exc-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.exceptionCategory = btn.dataset.excCat;
        renderExceptions();
      });
    });

    const filtered =
      state.exceptionCategory === 'Todos'
        ? DATA.exceptions
        : DATA.exceptions.filter((e) => e.category === state.exceptionCategory);

    listBox.innerHTML = filtered
      .map(
        (exc) => `
        <article id="${exc.id}" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200/70 dark:border-rose-900">
              ${escapeHtml(exc.category)}
            </span>
            <span class="text-[11px] font-mono text-slate-500 dark:text-slate-400">${escapeHtml(exc.article)}</span>
          </div>

          <h3 class="font-extrabold text-base text-slate-900 dark:text-white leading-snug">
            ${escapeHtml(exc.title)}
          </h3>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            ${escapeHtml(exc.summary)}
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70">
              <span class="block text-[10px] font-bold uppercase text-slate-400">Quién inicia</span>
              <span class="font-semibold text-slate-800 dark:text-slate-200">${escapeHtml(exc.whoStarts)}</span>
            </div>
            <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70">
              <span class="block text-[10px] font-bold uppercase text-slate-400">Ante quién</span>
              <span class="font-semibold text-slate-800 dark:text-slate-200">${escapeHtml(exc.target)}</span>
            </div>
          </div>

          <ol class="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-decimal pl-4 pt-1">
            ${exc.steps.map((st) => `<li>${escapeHtml(st)}</li>`).join('')}
          </ol>

          ${
            exc.templateId
              ? `<div class="pt-2">
                  <button type="button" data-jump-tpl="${exc.templateId}" class="jump-tpl-btn text-xs font-bold text-facet-600 dark:text-facet-400 hover:underline cursor-pointer">
                    📋 Ver modelo de nota listo para copiar ↓
                  </button>
                </div>`
              : ''
          }
        </article>
      `
      )
      .join('');

    listBox.querySelectorAll('.jump-tpl-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        jumpToElementInTab('plantillas', btn.dataset.jumpTpl);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Presentaciones / Defensas Anteriores (YouTube)
     ------------------------------------------------------------------------ */
  function renderDefenses() {
    const grid = document.getElementById('defensesGrid');
    if (!grid || !DATA.pastDefenses) return;

    grid.innerHTML = DATA.pastDefenses
      .map((vid) => {
        const ytUrl = `https://www.youtube.com/watch?v=${vid.id}`;
        const thumbUrl = `https://i.ytimg.com/vi/${vid.id}/hqdefault.jpg`;

        return `
          <a href="${ytUrl}" target="_blank" rel="noopener noreferrer" id="def-${vid.id}"
             class="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-facet-500 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div class="relative aspect-video bg-slate-900 overflow-hidden">
                <img src="${thumbUrl}" alt="${escapeHtml(vid.title)}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                <div class="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition flex items-center justify-center">
                  <span class="w-12 h-12 rounded-full bg-red-600/95 text-white flex items-center justify-center text-lg shadow-lg group-hover:scale-110 transition">▶</span>
                </div>
                <span class="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-white text-[11px] font-mono font-bold">${escapeHtml(vid.duration)}</span>
              </div>
              <div class="p-4 space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[11px] font-bold px-2 py-0.5 rounded-md bg-facet-50 dark:bg-facet-900/60 text-facet-700 dark:text-facet-200">
                    🎬 Defensa de TG
                  </span>
                  <span class="text-[11px] text-slate-400 group-hover:text-facet-500 font-semibold">YouTube ↗</span>
                </div>
                <h3 class="font-extrabold text-sm text-slate-900 dark:text-white leading-snug group-hover:text-facet-600 dark:group-hover:text-facet-300 transition">
                  ${escapeHtml(vid.title)}
                </h3>
                <p class="text-xs text-slate-600 dark:text-slate-300 font-medium">
                  👤 ${escapeHtml(vid.authors)}
                </p>
              </div>
            </div>
          </a>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     Checklist de Formato del Informe Final (Apartado 4)
     ------------------------------------------------------------------------ */
  function renderFormatChecklist() {
    const grid = document.getElementById('formatChecklistGrid');
    if (!grid) return;

    const groups = {};
    DATA.formatChecklist.forEach((item) => {
      if (!groups[item.group]) groups[item.group] = [];
      groups[item.group].push(item);
    });

    grid.innerHTML = Object.entries(groups)
      .map(
        ([groupName, items]) => `
        <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
          <h3 class="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-facet-500"></span>
            <span>${escapeHtml(groupName)}</span>
          </h3>
          <div class="space-y-2">
            ${items
              .map((it) => {
                const checked = Boolean(state.checks[it.id]);
                return `
                  <label class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      data-check-id="${it.id}"
                      class="custom-check fmt-check-input mt-0.5 w-4 h-4 rounded accent-facet-500 cursor-pointer shrink-0"
                      ${checked ? 'checked' : ''}
                    />
                    <span class="leading-snug">${escapeHtml(it.text)}</span>
                  </label>
                `;
              })
              .join('')}
          </div>
        </div>
      `
      )
      .join('');

    grid.querySelectorAll('.fmt-check-input').forEach((cb) => {
      cb.addEventListener('change', () => {
        toggleCheckItem(cb.dataset.checkId);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Plantillas de Correos, Notas y Carteles
     ------------------------------------------------------------------------ */
  function fillTemplateText(raw) {
    const todayStr = formatDateLongAr(new Date());
    const replacements = {
      '{{ALUMNO}}': state.autofill.alumno.trim() || '[Tu Nombre y Apellido]',
      '{{CX}}': state.autofill.cx.trim() || '[Tu CX]',
      '{{TITULO}}': state.autofill.titulo.trim() || '[Título del Trabajo de Graduación]',
      '{{TUTOR}}': state.autofill.tutor.trim() || '[Nombre del Tutor]',
      '{{FECHA}}': todayStr,
    };
    let out = raw;
    Object.entries(replacements).forEach(([token, val]) => {
      out = out.split(token).join(val);
    });
    return out;
  }

  function initTemplatesAutofill() {
    const toggleBtn = document.getElementById('toggleAutofillBtn');
    const panel = document.getElementById('autofillPanel');
    const inputs = {
      alumno: document.getElementById('tplInputAlumno'),
      cx: document.getElementById('tplInputCx'),
      titulo: document.getElementById('tplInputTitulo'),
      tutor: document.getElementById('tplInputTutor'),
    };

    if (toggleBtn && panel) {
      toggleBtn.addEventListener('click', () => {
        panel.classList.toggle('hidden');
      });
    }

    Object.entries(inputs).forEach(([key, input]) => {
      if (!input) return;
      input.value = state.autofill[key] || '';
      input.addEventListener('input', () => {
        state.autofill[key] = input.value;
        saveJson(STORAGE_KEYS.autofill, state.autofill);
        renderTemplates();
      });
    });
  }

  function renderTemplates() {
    const grid = document.getElementById('templatesGrid');
    if (!grid) return;

    grid.innerHTML = DATA.templates
      .map((tpl) => {
        const subject = fillTemplateText(tpl.subject);
        const body = fillTemplateText(tpl.body);
        const isEmail = tpl.tag.toLowerCase().includes('correo');
        const mailtoHref = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        return `
          <article id="${tpl.id}" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-3">
            <div class="space-y-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-facet-50 dark:bg-facet-900/60 text-facet-700 dark:text-facet-200">
                  ${escapeHtml(tpl.tag)}
                </span>
                <span class="text-[11px] text-slate-500 dark:text-slate-400">Para: ${escapeHtml(tpl.toLabel)}</span>
              </div>

              <h3 class="font-extrabold text-base text-slate-900 dark:text-white">
                ${escapeHtml(tpl.title)}
              </h3>

              ${
                isEmail
                  ? `<div class="text-xs px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                      <strong>Asunto:</strong> ${escapeHtml(subject)}
                    </div>`
                  : ''
              }

              <pre class="whitespace-pre-wrap font-sans text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 rounded-xl p-3.5 max-h-56 overflow-y-auto leading-relaxed">${escapeHtml(body)}</pre>
            </div>

            <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                data-copy-tpl="${tpl.id}"
                class="copy-tpl-btn px-3.5 py-2 rounded-xl bg-facet-500 hover:bg-facet-600 text-white text-xs font-bold transition cursor-pointer"
              >
                📋 Copiar texto
              </button>
              ${
                isEmail
                  ? `<a href="${escapeHtml(mailtoHref)}" class="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition">
                      ✉️ Abrir en correo
                    </a>`
                  : ''
              }
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('.copy-tpl-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tpl = DATA.templates.find((t) => t.id === btn.dataset.copyTpl);
        if (!tpl) return;
        const text = tpl.tag.toLowerCase().includes('correo')
          ? `Asunto: ${fillTemplateText(tpl.subject)}\n\n${fillTemplateText(tpl.body)}`
          : fillTemplateText(tpl.body);
        copyToClipboard(text).then((ok) => {
          showToast(ok ? '✅ Modelo copiado al portapapeles' : 'No se pudo copiar automáticamente');
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Práctica Profesional Supervisada (PPS) — Ing. en Computación FACET UNT
     ------------------------------------------------------------------------ */
  function renderPps() {
    const container = document.getElementById('ppsSection');
    if (!container || !DATA.pps) return;
    const pps = DATA.pps;

    const highlightsHtml = pps.highlights
      .map(
        (h) => `
        <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-facet-50 dark:bg-facet-900/50 text-xl flex items-center justify-center shrink-0">${h.icon}</div>
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wide text-slate-400">${escapeHtml(h.label)}</div>
            <div class="text-sm font-extrabold text-slate-900 dark:text-white">${escapeHtml(h.value)}</div>
          </div>
        </div>
      `
      )
      .join('');

    const stepsHtml = pps.steps
      .map(
        (st) => `
        <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-7 h-7 rounded-xl bg-facet-500 text-white text-xs font-extrabold flex items-center justify-center">${st.number}</span>
              <span class="text-xs font-bold px-2.5 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-200">⏱ ${escapeHtml(st.when)}</span>
            </div>
          </div>
          <h3 class="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">${escapeHtml(st.title)}</h3>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(st.what)}</p>
          <div class="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <span class="font-bold text-facet-700 dark:text-facet-300">✍️ Quién firma:</span>
            <span class="text-slate-600 dark:text-slate-300"> ${escapeHtml(st.whoSigns)}</span>
          </div>
        </div>
      `
      )
      .join('');

    const docsHtml = pps.docs
      .map((d) => {
        const url = getOfficialUrl(d.urlKey);
        const cls = d.highlight
          ? 'border-facet-500 ring-1 ring-facet-500/20 bg-facet-50/50 dark:bg-facet-900/30'
          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900';
        return `
          <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"
             class="group p-4 rounded-2xl border ${cls} hover:border-facet-500 hover:shadow-md transition flex flex-col justify-between gap-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-bold px-2 py-0.5 rounded-md bg-facet-100 dark:bg-facet-900/70 text-facet-700 dark:text-facet-200">${escapeHtml(d.badge)}</span>
              <span class="text-slate-400 group-hover:text-facet-500 font-bold text-sm">↗</span>
            </div>
            <div class="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-facet-600 dark:group-hover:text-facet-300 transition">${escapeHtml(d.title)}</div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(d.format)}</div>
          </a>
        `;
      })
      .join('');

    container.innerHTML = `
      <div class="rounded-2xl p-6 bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 text-white shadow-md flex flex-wrap items-end justify-between gap-4">
        <div class="max-w-3xl">
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-white/15 text-teal-50 text-xs font-bold uppercase tracking-wider">Ingeniería en Computación · FACET – UNT</span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
            💼 Práctica Profesional Supervisada (PPS)
          </h2>
          <p class="text-sm text-teal-50/95 mt-1.5 leading-relaxed">
            ${escapeHtml(pps.summary)}
          </p>
        </div>
        <a href="${escapeHtml(getOfficialUrl('ppsReglamento'))}" target="_blank" rel="noopener noreferrer"
           class="px-4 py-2.5 rounded-xl bg-white hover:bg-teal-50 text-teal-800 text-xs sm:text-sm font-bold shadow-sm transition shrink-0">
          📄 Reglamento PPS Oficial (PDF) ↗
        </a>
      </div>

      <!-- Aclaración clave: PPS vs Trabajo de Graduación -->
      <div class="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-xs sm:text-sm text-amber-950 dark:text-amber-100 flex items-start gap-3">
        <span class="text-lg leading-none shrink-0 mt-0.5">⚠️</span>
        <div>
          <strong>Importante: la PPS no tiene nada que ver con el Trabajo de Graduación (TG).</strong>
          Son dos requisitos obligatorios completamente independientes, con reglamentos, formularios, tutores y trámites separados. Podés realizarlos en momentos distintos sin que uno dependa del otro.
        </div>
      </div>

      <!-- Datos clave -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        ${highlightsHtml}
      </div>

      <!-- Paso a paso PPS -->
      <div class="space-y-3">
        <h3 class="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Paso a paso: cómo anotarte, qué firmar y en qué momento
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${stepsHtml}
        </div>
      </div>

      <!-- Trabajo equivalente + Formato Anexo II -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div class="p-6 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-2.5">
          <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">${escapeHtml(pps.equivalentWork.article)}</span>
          <h3 class="text-base font-extrabold text-emerald-950 dark:text-emerald-100">💼 ${escapeHtml(pps.equivalentWork.title)}</h3>
          <p class="text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 leading-relaxed">${escapeHtml(pps.equivalentWork.desc)}</p>
          <p class="text-xs font-semibold text-emerald-800 dark:text-emerald-300">${escapeHtml(pps.equivalentWork.action)}</p>
          <div class="pt-1">
            <a href="${escapeHtml(getOfficialUrl('ppsValidacion'))}" target="_blank" rel="noopener noreferrer"
               class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">
              📋 Abrir Solicitud de Validación de Trabajo como PPS ↗
            </a>
          </div>
        </div>

        <div class="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2.5">
          <span class="text-[11px] font-bold uppercase tracking-wider text-facet-600 dark:text-facet-400">Anexo II · Informe Final de PPS</span>
          <h3 class="text-base font-extrabold text-slate-900 dark:text-white">📐 Formato obligatorio del Informe de PPS</h3>
          <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
            ${pps.formatAnexo2.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
          </ul>
        </div>
      </div>

      <!-- Enlaces oficiales PPS -->
      <div class="space-y-3">
        <div>
          <h3 class="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Formularios, notas y enlaces oficiales de PPS (FACET – UNT)
          </h3>
          <p class="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            Son modelos de referencia enlazados al sitio oficial: verificá siempre con el Responsable de PPS o en la web de la carrera si no se modificaron o si se publicó algún cambio.
          </p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          ${docsHtml}
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Trámite de Título (Recién Graduado FACET – UNT)
     ------------------------------------------------------------------------ */
  function renderTitulo() {
    const container = document.getElementById('tituloSection');
    if (!container || !DATA.titulo) return;
    const t = DATA.titulo;

    const highlightsHtml = t.highlights
      .map(
        (h) => `
        <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-amber-200/80 dark:border-slate-800 shadow-sm flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-900/40 text-xl flex items-center justify-center shrink-0">${h.icon}</div>
          <div class="min-w-0">
            <div class="text-[11px] font-bold uppercase tracking-wide text-slate-400">${escapeHtml(h.label)}</div>
            <div class="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white truncate">${escapeHtml(h.value)}</div>
          </div>
        </div>
      `
      )
      .join('');

    const stepsHtml = t.steps
      .map(
        (st) => `
        <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-amber-200/80 dark:border-slate-800 shadow-sm space-y-2.5">
          <div class="flex items-center gap-2">
            <span class="w-7 h-7 rounded-xl bg-amber-600 text-white text-xs font-extrabold flex items-center justify-center">${st.number}</span>
            <span class="text-xs font-bold px-2.5 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200">⏱ ${escapeHtml(st.when)}</span>
          </div>
          <h3 class="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">${escapeHtml(st.title)}</h3>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(st.what)}</p>
        </div>
      `
      )
      .join('');

    const docsHtml = t.docs
      .map((d) => {
        const url = getOfficialUrl(d.urlKey);
        const cls = d.highlight
          ? 'border-amber-500 ring-1 ring-amber-500/20 bg-white dark:bg-slate-900'
          : 'border-amber-200/80 dark:border-slate-800 bg-white dark:bg-slate-900';
        return `
          <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"
             class="group p-4 rounded-2xl border ${cls} hover:border-amber-500 hover:shadow-md transition flex flex-col justify-between gap-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200">${escapeHtml(d.badge)}</span>
              <span class="text-slate-400 group-hover:text-amber-600 font-bold text-sm">↗</span>
            </div>
            <div class="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-300 transition">${escapeHtml(d.title)}</div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(d.format)}</div>
          </a>
        `;
      })
      .join('');

    container.innerHTML = `
      <div class="rounded-2xl p-6 bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-500 text-white shadow-md flex flex-wrap items-end justify-between gap-4">
        <div class="max-w-3xl">
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider">Recién Graduado · FACET – UNT</span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
            🎓 Trámite del Título y Diploma
          </h2>
          <p class="text-sm text-amber-50 mt-1.5 leading-relaxed">
            ${escapeHtml(t.summary)}
          </p>
        </div>
        <a href="${escapeHtml(getOfficialUrl('tramiteTitulo'))}" target="_blank" rel="noopener noreferrer"
           class="px-4 py-2.5 rounded-xl bg-white hover:bg-amber-50 text-amber-800 text-xs sm:text-sm font-bold shadow-sm transition shrink-0">
          🏛️ Web Oficial Trámite de Título ↗
        </a>
      </div>

      <!-- Datos clave -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        ${highlightsHtml}
      </div>

      <!-- Paso a paso -->
      <div class="space-y-3">
        <h3 class="text-sm font-extrabold uppercase tracking-wider text-amber-900 dark:text-amber-200">
          Paso a paso para solicitar tu Diploma y Analítico
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${stepsHtml}
        </div>
      </div>

      <!-- Enlaces oficiales -->
      <div class="space-y-3">
        <div>
          <h3 class="text-sm font-extrabold uppercase tracking-wider text-amber-900 dark:text-amber-200">
            Enlaces oficiales del trámite (FACET – UNT)
          </h3>
          <p class="text-xs text-amber-900/80 dark:text-amber-200/80 mt-0.5">
            Verificá siempre en la página oficial de Recién Graduados los aranceles y requisitos vigentes al momento de iniciar tu trámite.
          </p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          ${docsHtml}
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Buscador Global Instantáneo
     ------------------------------------------------------------------------ */
  function buildSearchIndex() {
    const items = [];
    DATA.stages.forEach((s) => {
      items.push({
        type: `Etapa ${s.number}`,
        title: s.title,
        subtitle: s.anexo + ' · ' + s.plazoBadge,
        haystack: normalizeText([s.title, s.shortTitle, s.summary, s.anexo, s.keywords, ...s.entregables].join(' ')),
        action: () => selectStage(s.id, true),
      });
    });
    DATA.documents.forEach((d) => {
      items.push({
        type: 'Documento',
        title: d.title,
        subtitle: d.format,
        haystack: normalizeText([d.title, d.description, d.badge].join(' ')),
        action: () => jumpToElementInTab('documentacion', d.id),
      });
    });
    DATA.exceptions.forEach((e) => {
      items.push({
        type: 'Excepción',
        title: e.title,
        subtitle: `${e.article} · ${e.whoStarts}`,
        haystack: normalizeText([e.title, e.summary, e.category, e.whoStarts, e.target, ...e.steps].join(' ')),
        action: () => {
          state.exceptionCategory = 'Todos';
          renderExceptions();
          jumpToElementInTab('excepciones', e.id);
        },
      });
    });
    DATA.formatChecklist.forEach((f) => {
      items.push({
        type: 'Formato',
        title: f.group,
        subtitle: f.text,
        haystack: normalizeText([f.group, f.text].join(' ')),
        action: () => switchTab('formato', true),
      });
    });
    DATA.templates.forEach((t) => {
      items.push({
        type: 'Plantilla',
        title: t.title,
        subtitle: t.tag,
        haystack: normalizeText([t.title, t.tag, t.toLabel, t.subject].join(' ')),
        action: () => jumpToElementInTab('plantillas', t.id),
      });
    });
    (DATA.pastDefenses || []).forEach((v) => {
      items.push({
        type: 'Defensa',
        title: v.title,
        subtitle: v.authors,
        haystack: normalizeText([v.title, v.authors, 'video youtube defensa presentacion'].join(' ')),
        action: () => jumpToElementInTab('defensas', `def-${v.id}`),
      });
    });
    if (DATA.pps) {
      items.push({
        type: 'PPS',
        title: 'Práctica Profesional Supervisada (PPS) — 200 hs',
        subtitle: 'Requisitos (Módulos I–VII), Anexo I/II, firmas, convenios y validación laboral',
        haystack: normalizeText([DATA.pps.summary, DATA.pps.equivalentWork.desc, 'pps practica profesional supervisada 200 horas convenio seguro modulos validar trabajo pasantia'].join(' ')),
        action: () => switchTab('pps', true),
      });
    }
    if (DATA.titulo) {
      items.push({
        type: 'Título',
        title: 'Trámite del Título, Diploma y Analítico (FACET – UNT)',
        subtitle: 'SIU-Guaraní 100%, Egresados, Acta de Nacimiento, Libre Deuda Biblioteca y Tesorería',
        haystack: normalizeText([DATA.titulo.summary, 'titulo diploma analitico egresados libre deuda biblioteca siu guarani acta nacimiento tesoreria arancel colacion'].join(' ')),
        action: () => switchTab('titulo', true),
      });
    }
    return items;
  }

  function jumpToElementInTab(tabId, elementId) {
    switchTab(tabId, false);
    setTimeout(() => {
      const el = document.getElementById(elementId);
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('search-hit-ring');
      setTimeout(() => el.classList.remove('search-hit-ring'), 2000);
    }, 60);
  }

  function initSearch() {
    const input = document.getElementById('globalSearchInput');
    const box = document.getElementById('searchResultsBox');
    if (!input || !box) return;

    const index = buildSearchIndex();

    function renderResults(query) {
      const q = normalizeText(query).trim();
      if (q.length < 2) {
        box.classList.add('hidden');
        return;
      }
      const tokens = q.split(/\s+/);
      const matches = index
        .filter((item) => tokens.every((tok) => item.haystack.includes(tok)))
        .slice(0, 8);

      if (matches.length === 0) {
        box.innerHTML = `<div class="p-4 text-xs text-slate-500 dark:text-slate-400">Sin resultados para "<strong>${escapeHtml(query)}</strong>". Probá con <em>prórroga</em>, <em>Anexo III</em>, <em>jurado</em> o <em>márgenes</em>.</div>`;
      } else {
        box.innerHTML = matches
          .map(
            (m, i) => `
            <button type="button" data-res-idx="${i}" class="search-res-btn w-full text-left px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 border-b last:border-b-0 border-slate-100 dark:border-slate-800 transition cursor-pointer">
              <div class="flex items-center gap-2">
                <span class="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-facet-50 dark:bg-facet-900/70 text-facet-700 dark:text-facet-200">${escapeHtml(m.type)}</span>
                <span class="text-xs font-bold text-slate-900 dark:text-white truncate">${escapeHtml(m.title)}</span>
              </div>
              <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">${escapeHtml(m.subtitle)}</div>
            </button>
          `
          )
          .join('');

        box.querySelectorAll('.search-res-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const match = matches[Number(btn.dataset.resIdx)];
            box.classList.add('hidden');
            input.value = '';
            if (match && match.action) match.action();
          });
        });
      }

      box.classList.remove('hidden');
    }

    input.addEventListener('input', () => renderResults(input.value));
    input.addEventListener('focus', () => {
      if (input.value.trim().length >= 2) renderResults(input.value);
    });
    document.addEventListener('click', (e) => {
      if (!box.contains(e.target) && e.target !== input) {
        box.classList.add('hidden');
      }
    });
  }

  /* ------------------------------------------------------------------------
     Reinicio de progreso
     ------------------------------------------------------------------------ */
  function initResetProgress() {
    const btn = document.getElementById('resetProgressBtn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      if (!window.confirm('¿Querés borrar todas las casillas marcadas en este navegador?')) return;
      state.checks = {};
      saveJson(STORAGE_KEYS.checks, state.checks);
      updateOverallProgress();
      renderQuickOverview();
      renderRoadmapStepper();
      renderStageDetail();
      renderFormatChecklist();
      showToast('Progreso reiniciado');
    });
  }

  /* ------------------------------------------------------------------------
     Inicialización
     ------------------------------------------------------------------------ */
  function bootstrap() {
    initTheme();
    initStaticLinks();
    initTabs();
    initQuickSpotlightControls();
    initTemplatesAutofill();
    initSearch();
    initResetProgress();

    renderQuickOverview();
    renderRoadmapStepper();
    renderStageDetail();
    renderDocuments();
    renderExceptions();
    renderFormatChecklist();
    renderTemplates();
    renderDefenses();
    renderPps();
    renderTitulo();
    updateOverallProgress();
    switchTab(state.activeTab, false);
  }

  document.addEventListener('DOMContentLoaded', bootstrap);
})();
