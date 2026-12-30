(function () {
  'use strict';

  const Storage = window.ChronoStorage;
  const Audio = window.ChronoAudio;
  const Scenes = window.ChronoScenes;

  const BADGES = [
    { id: 'first_run', icon: '🎯', name: 'Primo Passo', desc: 'Avvia la tua prima sessione' },
    { id: 'first_goal', icon: '🏅', name: 'Obiettivo Centrato', desc: 'Completa il tuo primo obiettivo' },
    { id: 'explorer', icon: '🗺️', name: 'Esploratore', desc: 'Prova tutti e 6 i mondi animati' },
    { id: 'pickaxe_repair', icon: '🔧', name: 'Mastro Riparatore', desc: 'Ripara uno strumento rotto' },
    { id: 'steady_hand', icon: '🛡️', name: 'Mano Ferma', desc: 'Completa una sessione senza distrazioni' },
    { id: 'lap_master', icon: '⚡', name: 'Cronometrista', desc: 'Registra almeno 5 giri in una sessione' },
    { id: 'daily_hero', icon: '☀️', name: 'Giornata D’Oro', desc: 'Raggiungi il target giornaliero' },
    { id: 'three_sessions', icon: '🔥', name: 'Ritmo Costante', desc: 'Completa 3 sessioni totali' },
    { id: 'hour_club', icon: '💎', name: 'Club dell’Ora', desc: 'Accumula 60 minuti totali completati' },
    { id: 'custom_creator', icon: '✨', name: 'Architetto del Tempo', desc: 'Crea un obiettivo personalizzato' },
  ];

  // App state
  const state = Storage.load();
  Audio.enabled = !!state.soundEnabled;

  let status = 'idle'; // idle | running | paused | broken | victory
  let elapsedMs = 0;
  let timerDurationMs = 300000;
  let lastFrameTs = null;
  let lastLapTotalMs = 0;
  let laps = [];
  let goalCompletedThisRun = false;
  let reachedMilestones = new Set();
  let hadBreakThisRun = false;
  let hiddenAtTs = null;
  let graceInterval = null;

  // DOM helpers
  const $ = (id) => document.getElementById(id);
  const el = {
    body: document.body,
    canvas: $('sceneCanvas'),
    canvasWrap: $('canvasWrap'),
    scenesGrid: $('scenesGrid'),
    sceneBadgeText: $('sceneBadgeText'),
    sceneNarration: $('sceneNarration'),
    timeMain: $('timeMain'),
    timeMs: $('timeMs'),
    btnToggleMs: $('btnToggleMs'),
    progressGoalLabel: $('progressGoalLabel'),
    progressPercent: $('progressPercent'),
    progressFill: $('progressFill'),
    btnStartPause: $('btnStartPause'),
    startPauseIcon: $('startPauseIcon'),
    startPauseLabel: $('startPauseLabel'),
    btnLap: $('btnLap'),
    btnReset: $('btnReset'),
    btnTestBreak: $('btnTestBreak'),
    btnSound: $('btnSound'),
    btnZen: $('btnZen'),
    btnExitZen: $('btnExitZen'),
    guardPill: $('guardPill'),
    guardSelect: $('guardSelect'),
    timerPresets: $('timerPresets'),
    customTimerMinutes: $('customTimerMinutes'),
    btnApplyCustomTimer: $('btnApplyCustomTimer'),
    graceOverlay: $('graceOverlay'),
    graceCountdown: $('graceCountdown'),
    graceTitle: $('graceTitle'),
    graceText: $('graceText'),
    brokenOverlay: $('brokenOverlay'),
    brokenEmoji: $('brokenEmoji'),
    brokenTitle: $('brokenTitle'),
    brokenDesc: $('brokenDesc'),
    btnRepair: $('btnRepair'),
    btnKeepPaused: $('btnKeepPaused'),
    victoryOverlay: $('victoryOverlay'),
    victoryEmoji: $('victoryEmoji'),
    victoryTitle: $('victoryTitle'),
    victoryDesc: $('victoryDesc'),
    btnVictoryContinue: $('btnVictoryContinue'),
    btnVictoryKeep: $('btnVictoryKeep'),
    statToday: $('statToday'),
    statStreak: $('statStreak'),
    statBadges: $('statBadges'),
    dailyProgressText: $('dailyProgressText'),
    dailyBarFill: $('dailyBarFill'),
    dailyEncouragement: $('dailyEncouragement'),
    goalsList: $('goalsList'),
    lapsList: $('lapsList'),
    lapsSummary: $('lapsSummary'),
    lapsCount: $('lapsCount'),
    badgesGrid: $('badgesGrid'),
    badgesProgressLabel: $('badgesProgressLabel'),
    historyStats: $('historyStats'),
    historyList: $('historyList'),
    goalModal: $('goalModal'),
    goalForm: $('goalForm'),
    goalTitleInput: $('goalTitleInput'),
    goalMinutesInput: $('goalMinutesInput'),
    goalSecondsInput: $('goalSecondsInput'),
    goalSceneInput: $('goalSceneInput'),
    dailyModal: $('dailyModal'),
    dailyForm: $('dailyForm'),
    dailyMinutesInput: $('dailyMinutesInput'),
    toastStack: $('toastStack'),
  };

  // Renderer
  const renderer = new Scenes.Renderer(el.canvas, (sceneId) => {
    Audio.playAction(sceneId);
  });

  function formatDuration(ms, showHours = false) {
    const clamped = Math.max(0, Math.floor(ms));
    const totalSec = Math.floor(clamped / 1000);
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const cs = Math.floor((clamped % 1000) / 10);
    const main = (hrs > 0 || showHours)
      ? `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
      : `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    return { main, cs: `.${String(cs).padStart(2, '0')}` };
  }

  function formatShortSec(sec) {
    if (sec >= 3600) {
      const h = Math.floor(sec / 3600);
      const m = Math.round((sec % 3600) / 60);
      return m ? `${h}h ${m}m` : `${h}h`;
    }
    if (sec >= 60) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return s ? `${m}:${String(s).padStart(2, '0')}` : `${m}m`;
    }
    return `${sec}s`;
  }

  function getActiveGoal() {
    return state.goals.find(g => g.id === state.activeGoalId) || state.goals[0] || null;
  }

  function getTargetMs() {
    if (state.mode === 'timer') return timerDurationMs;
    const g = getActiveGoal();
    return g ? g.durationSec * 1000 : 300000;
  }

  function getProgress() {
    const target = Math.max(1000, getTargetMs());
    return Math.min(1, elapsedMs / target);
  }

  function persist() {
    Storage.save(state);
  }

  // Toast notifications
  function toast(msg, type = 'accent', icon = '✨') {
    const div = document.createElement('div');
    div.className = `toast ${type}`;
    div.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
    el.toastStack.appendChild(div);
    setTimeout(() => {
      div.classList.add('fade-out');
      setTimeout(() => div.remove(), 260);
    }, 3200);
  }

  // Achievements
  function unlockBadge(id) {
    if (state.unlockedBadges.includes(id)) return;
    state.unlockedBadges.push(id);
    const b = BADGES.find(x => x.id === id);
    if (b) {
      Audio.playBadge();
      toast(`Traguardo sbloccato: <strong>${b.name}</strong>`, 'success', b.icon);
    }
    persist();
    renderBadges();
    renderTopStats();
  }

  function checkBadges() {
    if (state.visitedScenes.length >= Scenes.META.length) unlockBadge('explorer');
    if (state.repairCount >= 1) unlockBadge('pickaxe_repair');
    if (state.perfectSessions >= 1) unlockBadge('steady_hand');
    const completedTotal = state.history.filter(h => h.outcome === 'completed').length;
    if (completedTotal >= 1) unlockBadge('first_goal');
    if (completedTotal >= 3) unlockBadge('three_sessions');
    const totalSec = state.history.filter(h => h.outcome === 'completed').reduce((s, h) => s + h.durationSec, 0);
    if (totalSec >= 3600) unlockBadge('hour_club');
    if (getTodayMinutes() >= state.dailyTargetMin) unlockBadge('daily_hero');
  }

  function getTodayMinutes() {
    const today = Storage.todayKey();
    const secs = state.history
      .filter(h => h.dateKey === today && h.outcome === 'completed')
      .reduce((s, h) => s + h.durationSec, 0);
    return Math.round(secs / 60);
  }

  function recordSession(outcome) {
    const durSec = Math.max(1, Math.round(elapsedMs / 1000));
    const goal = getActiveGoal();
    const meta = Scenes.BY_ID[state.scene];
    const entry = {
      id: 'h-' + Date.now(),
      title: state.mode === 'timer' ? `Timer ${formatShortSec(Math.round(timerDurationMs / 1000))}` : (goal ? goal.title : 'Sessione libera'),
      scene: state.scene,
      emoji: meta ? meta.emoji : '⏱️',
      durationSec: durSec,
      outcome, // completed | broken
      dateKey: Storage.todayKey(),
      timestamp: new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })
    };
    state.history.unshift(entry);
    if (state.history.length > 80) state.history.length = 80;

    if (outcome === 'completed') {
      const today = Storage.todayKey();
      if (state.lastCompletedDate === today) {
        // Streak stays
      } else if (state.lastCompletedDate === Storage.yesterdayKey()) {
        state.streakDays += 1;
      } else {
        state.streakDays = 1;
      }
      state.lastCompletedDate = today;
      if (goal && state.mode === 'stopwatch') {
        goal.completedCount = (goal.completedCount || 0) + 1;
      }
      if (!hadBreakThisRun) state.perfectSessions += 1;
    } else if (outcome === 'broken') {
      state.breakCount += 1;
    }
    persist();
    checkBadges();
    renderGoals();
    renderHistory();
    renderTopStats();
  }

  // Scene selection
  function selectScene(sceneId, silent = false) {
    if (!Scenes.BY_ID[sceneId]) return;
    state.scene = sceneId;
    if (!state.visitedScenes.includes(sceneId)) {
      state.visitedScenes.push(sceneId);
      checkBadges();
    }
    el.body.dataset.scene = sceneId;
    renderer.setScene(sceneId);
    if (!silent) Audio.playClick();
    updateOverlaysText();
    renderScenesGrid();
    updateNarration();
    persist();
  }

  function setStatus(nextStatus) {
    status = nextStatus;
    el.body.dataset.status = nextStatus;
    el.brokenOverlay.classList.toggle('hidden', nextStatus !== 'broken');
    el.victoryOverlay.classList.toggle('hidden', nextStatus !== 'victory');
    updateControlsUI();
    updateNarration();
    renderer.setState(nextStatus, getProgress(), elapsedMs / 1000);
  }

  function updateOverlaysText() {
    const meta = Scenes.BY_ID[state.scene];
    el.brokenEmoji.textContent = meta.brokenEmoji;
    el.brokenTitle.textContent = meta.brokenTitle;
    el.brokenDesc.textContent = meta.brokenDesc;
    el.victoryEmoji.textContent = meta.victoryEmoji;
    el.victoryTitle.textContent = meta.victoryTitle;
    el.victoryDesc.textContent = meta.victoryDesc;
  }

  function updateNarration() {
    const meta = Scenes.BY_ID[state.scene];
    let text = meta.narrations.idle;
    let badge = 'Pronto';
    if (status === 'running') {
      badge = 'In corso';
      const idx = Math.min(3, Math.floor(getProgress() * 4));
      text = meta.narrations.running[idx];
    } else if (status === 'paused') {
      badge = 'In pausa';
      text = meta.narrations.paused;
    } else if (status === 'broken') {
      badge = 'Rotto!';
      text = meta.narrations.broken;
    } else if (status === 'victory') {
      badge = 'Completato!';
      text = meta.narrations.victory;
    }
    el.sceneBadgeText.textContent = badge;
    el.sceneNarration.textContent = text;
  }

  function updateControlsUI() {
    if (status === 'running') {
      el.startPauseIcon.textContent = '❚❚';
      el.startPauseLabel.textContent = 'Pausa';
    } else if (status === 'paused') {
      el.startPauseIcon.textContent = '▶';
      el.startPauseLabel.textContent = 'Riprendi';
    } else {
      el.startPauseIcon.textContent = '▶';
      el.startPauseLabel.textContent = 'Avvia';
    }
    el.btnStartPause.disabled = status === 'broken';
    el.btnLap.disabled = state.mode === 'timer' || (status !== 'running' && status !== 'paused');
    el.btnReset.disabled = status === 'idle' && elapsedMs === 0 && laps.length === 0;
  }

  function updateTimeUI() {
    const displayMs = state.mode === 'timer'
      ? Math.max(0, timerDurationMs - elapsedMs)
      : elapsedMs;
    const fmt = formatDuration(displayMs);
    el.timeMain.textContent = fmt.main;
    el.timeMs.textContent = fmt.cs;
    el.timeMs.classList.toggle('hidden-ms', !state.showMs);
    el.btnToggleMs.classList.toggle('active', state.showMs);

    const pct = Math.round(getProgress() * 100);
    el.progressFill.style.width = `${pct}%`;
    el.progressPercent.textContent = `${pct}%`;
    if (state.mode === 'timer') {
      el.progressGoalLabel.textContent = `Timer Focus: ${formatShortSec(Math.round(timerDurationMs / 1000))}`;
    } else {
      const g = getActiveGoal();
      el.progressGoalLabel.textContent = g
        ? `Obiettivo attivo: ${g.title} (${formatShortSec(g.durationSec)})`
        : 'Cronometro libero';
    }
  }

  // Actions
  function startOrPause() {
    if (status === 'broken') return;
    if (status === 'running') {
      Audio.playPause();
      setStatus('paused');
    } else {
      if (status === 'victory' && state.mode === 'timer') {
        resetSession(false);
      }
      Audio.playStart();
      unlockBadge('first_run');
      lastFrameTs = performance.now();
      setStatus('running');
    }
  }

  function resetSession(playAudio = true) {
    clearGraceTimer();
    elapsedMs = 0;
    lastLapTotalMs = 0;
    laps = [];
    goalCompletedThisRun = false;
    reachedMilestones.clear();
    hadBreakThisRun = false;
    if (playAudio) Audio.playClick();
    setStatus('idle');
    renderLaps();
    updateTimeUI();
  }

  function addLap() {
    if (state.mode === 'timer' || (status !== 'running' && status !== 'paused')) return;
    const splitMs = elapsedMs - lastLapTotalMs;
    lastLapTotalMs = elapsedMs;
    laps.unshift({ num: laps.length + 1, splitMs, totalMs: elapsedMs });
    Audio.playLap();
    if (laps.length >= 5) unlockBadge('lap_master');
    renderLaps();
  }

  function triggerBreakPenalty(reason = 'Hai lasciato la pagina') {
    if (status === 'broken') return;
    clearGraceTimer();
    hadBreakThisRun = true;
    Audio.playBreak(state.scene);
    updateOverlaysText();
    setStatus('broken');
    recordSession('broken');
    toast(`${Scenes.BY_ID[state.scene].brokenTitle}`, 'danger', '💥');
  }

  function repairAndResume() {
    state.repairCount += 1;
    persist();
    Audio.playRepair();
    renderer.triggerRepair();
    checkBadges();
    el.brokenOverlay.classList.add('hidden');
    // Reset cleanly or let them restart immediately
    elapsedMs = 0;
    lastLapTotalMs = 0;
    goalCompletedThisRun = false;
    reachedMilestones.clear();
    hadBreakThisRun = false;
    laps = [];
    renderLaps();
    setStatus('idle');
    updateTimeUI();
    toast('Strumento riparato e pronto a ripartire!', 'success', '✨');
  }

  function triggerVictory() {
    goalCompletedThisRun = true;
    Audio.playVictory();
    updateOverlaysText();
    setStatus('victory');
    recordSession('completed');
  }

  // Grace timer logic (when guardMode === 'grace')
  function clearGraceTimer() {
    if (graceInterval) {
      clearInterval(graceInterval);
      graceInterval = null;
    }
    el.graceOverlay.classList.add('hidden');
    hiddenAtTs = null;
  }

  function handleVisibilityChange() {
    if (state.guardMode === 'off') return;
    if (document.hidden) {
      if (status !== 'running') return;
      if (state.guardMode === 'strict') {
        triggerBreakPenalty();
      } else if (state.guardMode === 'grace') {
        hiddenAtTs = Date.now();
      }
    } else if (hiddenAtTs && status === 'running' && state.guardMode === 'grace') {
      const awaySec = (Date.now() - hiddenAtTs) / 1000;
      hiddenAtTs = null;
      if (awaySec >= 5) {
        triggerBreakPenalty();
      } else {
        const left = Math.max(1, Math.ceil(5 - awaySec));
        Audio.playWarning();
        el.graceOverlay.classList.remove('hidden');
        el.graceTitle.textContent = 'Attento alla distrazione!';
        el.graceText.textContent = `Eri via da ${awaySec.toFixed(1)}s. Oltre 5s si rompe tutto!`;
        setTimeout(() => el.graceOverlay.classList.add('hidden'), 2400);
      }
    }
  }

  // Rendering UI sections
  function renderScenesGrid() {
    el.scenesGrid.innerHTML = Scenes.META.map(m => `
      <button type="button" class="scene-tile ${state.scene === m.id ? 'active' : ''}"
        data-scene-id="${m.id}" style="--scene-accent: ${m.accent}">
        <span class="scene-tile-key">${m.key}</span>
        <span class="scene-tile-icon">${m.emoji}</span>
        <span class="scene-tile-body">
          <span class="scene-tile-title">${m.name}</span>
          <span class="scene-tile-desc">${m.short}</span>
          <span class="scene-tile-fail">⚡ ${m.failHint}</span>
        </span>
      </button>
    `).join('');
  }

  function renderGoals() {
    const todayMin = getTodayMinutes();
    const target = state.dailyTargetMin;
    const pct = Math.min(100, Math.round((todayMin / Math.max(1, target)) * 100));
    el.dailyProgressText.textContent = `${todayMin} / ${target} min`;
    el.dailyBarFill.style.width = `${pct}%`;
    el.dailyEncouragement.textContent = pct >= 100
      ? 'Obiettivo giornaliero superato! Fantastico! 🎉'
      : todayMin === 0
        ? 'Inizia la prima sessione di oggi ✨'
        : `Ti mancano ${Math.max(1, target - todayMin)} min per completare la giornata.`;

    el.goalsList.innerHTML = state.goals.map(g => {
      const m = Scenes.BY_ID[g.scene] || Scenes.META[0];
      const active = g.id === state.activeGoalId;
      return `
        <div class="goal-item ${active ? 'active' : ''}" data-goal-id="${g.id}" role="button" tabindex="0">
          <span class="goal-emoji">${m.emoji}</span>
          <div class="goal-info">
            <div class="goal-title">${escapeHtml(g.title)}</div>
            <div class="goal-meta">
              <span class="mono">${formatShortSec(g.durationSec)}</span>
              <span>• ${m.name}</span>
              ${g.completedCount > 0 ? `<span class="goal-done-tag">✓ ${g.completedCount}×</span>` : ''}
            </div>
          </div>
          ${!g.builtIn ? `<button type="button" class="goal-del" data-del-goal="${g.id}" title="Elimina obiettivo">✕</button>` : ''}
        </div>
      `;
    }).join('');
  }

  function renderLaps() {
    el.lapsCount.textContent = String(laps.length);
    if (!laps.length) {
      el.lapsSummary.innerHTML = '';
      el.lapsList.innerHTML = `<div class="empty-state">Premi <strong>Giro</strong> o il tasto <strong>L</strong> mentre il cronometro scorre per registrare i tuoi parziali.</div>`;
      return;
    }
    const splits = laps.map(l => l.splitMs);
    const best = Math.min(...splits);
    const slow = Math.max(...splits);
    const avg = splits.reduce((a, b) => a + b, 0) / splits.length;
    el.lapsSummary.innerHTML = `
      <div class="mini-stat"><span>Migliore</span><strong>${formatDuration(best).main}${formatDuration(best).cs}</strong></div>
      <div class="mini-stat"><span>Media</span><strong>${formatDuration(avg).main}${formatDuration(avg).cs}</strong></div>
    `;
    el.lapsList.innerHTML = laps.map(l => {
      const cls = laps.length >= 2 ? (l.splitMs === best ? 'best' : l.splitMs === slow ? 'slow' : '') : '';
      const sp = formatDuration(l.splitMs);
      const tot = formatDuration(l.totalMs);
      return `
        <div class="lap-row ${cls}">
          <span class="lap-idx">#${String(l.num).padStart(2, '0')}</span>
          <span class="lap-split">${sp.main}${sp.cs}</span>
          <span class="lap-total">${tot.main}${tot.cs}</span>
        </div>
      `;
    }).join('');
  }

  function renderBadges() {
    el.badgesProgressLabel.textContent = `${state.unlockedBadges.length} su ${BADGES.length}`;
    el.badgesGrid.innerHTML = BADGES.map(b => {
      const unlocked = state.unlockedBadges.includes(b.id);
      return `
        <div class="badge-tile ${unlocked ? 'unlocked' : ''}">
          <span class="badge-tile-icon">${b.icon}</span>
          <span class="badge-tile-name">${b.name}</span>
          <span class="badge-tile-desc">${b.desc}</span>
        </div>
      `;
    }).join('');
  }

  function renderHistory() {
    const completed = state.history.filter(h => h.outcome === 'completed');
    const broken = state.history.filter(h => h.outcome === 'broken');
    const totalMin = Math.round(completed.reduce((s, h) => s + h.durationSec, 0) / 60);
    el.historyStats.innerHTML = `
      <div class="mini-stat"><span>Completate</span><strong>${completed.length} (${totalMin}m)</strong></div>
      <div class="mini-stat"><span>Rotture</span><strong>${broken.length}</strong></div>
    `;
    if (!state.history.length) {
      el.historyList.innerHTML = `<div class="empty-state">Nessuna sessione ancora salvata. Completa un obiettivo per vederlo qui!</div>`;
      return;
    }
    el.historyList.innerHTML = state.history.slice(0, 24).map(h => `
      <div class="history-item">
        <span class="history-item-emoji">${h.emoji}</span>
        <div class="history-item-info">
          <div class="history-item-title">${escapeHtml(h.title)}</div>
          <div class="history-item-sub">${h.dateKey} • ${h.timestamp}</div>
        </div>
        <div class="history-item-right">
          ${formatShortSec(h.durationSec)}
          <span class="status-chip ${h.outcome}">${h.outcome === 'completed' ? 'Completato' : 'Rotto'}</span>
        </div>
      </div>
    `).join('');
  }

  function renderTopStats() {
    el.statToday.textContent = `${getTodayMinutes()}m`;
    el.statStreak.textContent = String(state.streakDays);
    el.statBadges.textContent = `${state.unlockedBadges.length}/${BADGES.length}`;
  }

  function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll('.seg-btn').forEach(btn => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    el.timerPresets.classList.toggle('hidden', mode !== 'timer');
    resetSession(false);
    persist();
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  // Event bindings
  function bindEvents() {
    el.btnStartPause.addEventListener('click', startOrPause);
    el.btnLap.addEventListener('click', addLap);
    el.btnReset.addEventListener('click', () => resetSession(true));
    el.btnTestBreak.addEventListener('click', () => triggerBreakPenalty('Test manuale'));
    el.btnRepair.addEventListener('click', repairAndResume);
    el.btnKeepPaused.addEventListener('click', () => resetSession(true));
    el.btnVictoryContinue.addEventListener('click', () => resetSession(true));
    el.btnVictoryKeep.addEventListener('click', () => {
      el.victoryOverlay.classList.add('hidden');
      if (state.mode === 'stopwatch') {
        lastFrameTs = performance.now();
        setStatus('running');
      } else {
        setStatus('paused');
      }
    });

    el.btnToggleMs.addEventListener('click', () => {
      state.showMs = !state.showMs;
      persist();
      updateTimeUI();
    });

    el.btnSound.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      Audio.enabled = state.soundEnabled;
      el.btnSound.classList.toggle('muted', !state.soundEnabled);
      persist();
      if (state.soundEnabled) Audio.playClick();
    });

    el.btnZen.addEventListener('click', () => {
      el.body.classList.toggle('zen-mode');
      setTimeout(() => renderer.resize(), 60);
    });
    el.btnExitZen.addEventListener('click', () => {
      el.body.classList.remove('zen-mode');
      setTimeout(() => renderer.resize(), 60);
    });

    // Guard mode
    el.guardSelect.value = state.guardMode;
    el.guardPill.dataset.guard = state.guardMode;
    el.guardSelect.addEventListener('change', (e) => {
      state.guardMode = e.target.value;
      el.guardPill.dataset.guard = state.guardMode;
      persist();
      Audio.playClick();
    });

    // Mode segmented
    document.querySelectorAll('.seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        Audio.playClick();
        setMode(btn.dataset.mode);
      });
    });

    // Timer presets
    el.timerPresets.querySelectorAll('.preset-chip[data-seconds]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sec = Number(btn.dataset.seconds);
        timerDurationMs = sec * 1000;
        el.timerPresets.querySelectorAll('.preset-chip[data-seconds]').forEach(b => b.classList.toggle('active', b === btn));
        resetSession(true);
      });
    });
    el.btnApplyCustomTimer.addEventListener('click', () => {
      const m = Math.max(1, Math.min(180, Number(el.customTimerMinutes.value) || 10));
      timerDurationMs = m * 60 * 1000;
      el.timerPresets.querySelectorAll('.preset-chip[data-seconds]').forEach(b => b.classList.remove('active'));
      resetSession(true);
      toast(`Timer impostato a ${m} minuti`, 'accent', '⏱️');
    });

    // Canvas click interaction
    el.canvasWrap.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const rect = el.canvasWrap.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      renderer.triggerClick(nx, ny);
    });

    // Scene cards
    el.scenesGrid.addEventListener('click', (e) => {
      const tile = e.target.closest('[data-scene-id]');
      if (!tile) return;
      selectScene(tile.dataset.sceneId);
    });

    // Side tabs
    document.querySelectorAll('.side-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        Audio.playClick();
        const name = tab.dataset.tab;
        document.querySelectorAll('.side-tab').forEach(t => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        document.querySelectorAll('.tab-pane').forEach(p => {
          p.classList.toggle('active', p.id === `pane-${name}`);
        });
      });
    });

    // Goals interaction
    el.goalsList.addEventListener('click', (e) => {
      const del = e.target.closest('[data-del-goal]');
      if (del) {
        e.stopPropagation();
        const id = del.dataset.delGoal;
        state.goals = state.goals.filter(g => g.id !== id);
        if (state.activeGoalId === id && state.goals[0]) state.activeGoalId = state.goals[0].id;
        persist();
        renderGoals();
        updateTimeUI();
        return;
      }
      const item = e.target.closest('[data-goal-id]');
      if (!item) return;
      const goal = state.goals.find(g => g.id === item.dataset.goalId);
      if (!goal) return;
      state.activeGoalId = goal.id;
      if (state.mode === 'timer') timerDurationMs = goal.durationSec * 1000;
      selectScene(goal.scene, true);
      Audio.playClick();
      goalCompletedThisRun = false;
      reachedMilestones.clear();
      renderGoals();
      updateTimeUI();
      toast(`Obiettivo attivo: <strong>${escapeHtml(goal.title)}</strong>`, 'accent', Scenes.BY_ID[goal.scene].emoji);
    });

    // Clear laps / history
    $('btnClearLaps').addEventListener('click', () => { laps = []; lastLapTotalMs = elapsedMs; renderLaps(); });
    $('btnClearHistory').addEventListener('click', () => {
      state.history = [];
      persist();
      renderHistory();
      renderTopStats();
      renderGoals();
    });

    // Goal modal
    const openGoalModal = () => { el.goalModal.classList.remove('hidden'); el.goalTitleInput.focus(); };
    const closeGoalModal = () => { el.goalModal.classList.add('hidden'); };
    $('btnOpenGoalModal').addEventListener('click', openGoalModal);
    $('btnCloseGoalModal').addEventListener('click', closeGoalModal);
    $('btnCancelGoalModal').addEventListener('click', closeGoalModal);
    el.goalModal.addEventListener('click', (e) => { if (e.target === el.goalModal) closeGoalModal(); });
    el.goalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = el.goalTitleInput.value.trim();
      const mins = Math.max(0, Number(el.goalMinutesInput.value) || 0);
      const secs = Math.max(0, Math.min(59, Number(el.goalSecondsInput.value) || 0));
      const totalSec = Math.max(10, mins * 60 + secs);
      const scene = el.goalSceneInput.value;
      const newGoal = { id: 'g-' + Date.now(), title, durationSec: totalSec, scene, completedCount: 0, builtIn: false };
      state.goals.unshift(newGoal);
      state.activeGoalId = newGoal.id;
      unlockBadge('custom_creator');
      selectScene(scene, true);
      persist();
      renderGoals();
      updateTimeUI();
      el.goalForm.reset();
      el.goalMinutesInput.value = 15;
      el.goalSecondsInput.value = 0;
      closeGoalModal();
      toast(`Obiettivo creato: <strong>${escapeHtml(title)}</strong>`, 'success', '🎯');
    });

    // Daily modal
    const closeDaily = () => el.dailyModal.classList.add('hidden');
    $('btnEditDaily').addEventListener('click', () => {
      el.dailyMinutesInput.value = state.dailyTargetMin;
      el.dailyModal.classList.remove('hidden');
    });
    $('btnCloseDailyModal').addEventListener('click', closeDaily);
    $('btnCancelDailyModal').addEventListener('click', closeDaily);
    el.dailyModal.addEventListener('click', (e) => { if (e.target === el.dailyModal) closeDaily(); });
    el.dailyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.dailyTargetMin = Math.max(1, Math.min(600, Number(el.dailyMinutesInput.value) || 30));
      persist();
      renderGoals();
      checkBadges();
      closeDaily();
    });

    // Visibility / Leave-page penalty
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        startOrPause();
      } else if (e.key.toLowerCase() === 'l') {
        addLap();
      } else if (e.key.toLowerCase() === 'r') {
        resetSession(true);
      } else if (e.key.toLowerCase() === 'z') {
        el.body.classList.toggle('zen-mode');
        setTimeout(() => renderer.resize(), 60);
      } else if (e.key.toLowerCase() === 'm') {
        el.btnSound.click();
      } else if (e.key >= '1' && e.key <= '6') {
        const meta = Scenes.META[Number(e.key) - 1];
        if (meta) selectScene(meta.id);
      } else if (e.key === 'Escape') {
        el.body.classList.remove('zen-mode');
        closeGoalModal();
        closeDaily();
        setTimeout(() => renderer.resize(), 60);
      }
    });

    window.addEventListener('resize', () => renderer.resize());
  }

  // Main animation & precision clock loop
  function frame(now) {
    if (!lastFrameTs) lastFrameTs = now;
    const dt = Math.max(0, (now - lastFrameTs) / 1000);
    lastFrameTs = now;

    if (status === 'running') {
      elapsedMs += dt * 1000;
      const p = getProgress();

      // Milestone toast feedback
      [0.25, 0.5, 0.75].forEach(m => {
        if (p >= m && !reachedMilestones.has(m)) {
          reachedMilestones.add(m);
          updateNarration();
          if (getTargetMs() >= 45000) {
            toast(`Traguardo intermedio: ${Math.round(m * 100)}% completato!`, 'accent', Scenes.BY_ID[state.scene].emoji);
          }
        }
      });

      if (!goalCompletedThisRun && elapsedMs >= getTargetMs()) {
        if (state.mode === 'timer') elapsedMs = timerDurationMs;
        triggerVictory();
      }
      updateTimeUI();
    }

    renderer.setState(status, getProgress(), elapsedMs / 1000);
    renderer.step(dt);
    requestAnimationFrame(frame);
  }

  // Boot
  function init() {
    el.btnSound.classList.toggle('muted', !state.soundEnabled);
    el.body.dataset.scene = state.scene;
    renderer.setScene(state.scene);
    setMode(state.mode);
    renderScenesGrid();
    renderGoals();
    renderLaps();
    renderBadges();
    renderHistory();
    renderTopStats();
    updateOverlaysText();
    updateNarration();
    updateTimeUI();
    bindEvents();
    requestAnimationFrame(frame);
  }

  init();
})();
