(function () {
  'use strict';

  const KEY = 'cronomondo_state_v1';

  const DEFAULT_GOALS = [
    { id: 'g-sprint', title: 'Sprint Veloce', durationSec: 300, scene: 'mine', completedCount: 0, builtIn: true },
    { id: 'g-pomodoro', title: 'Deep Work (Pomodoro)', durationSec: 1500, scene: 'forge', completedCount: 0, builtIn: true },
    { id: 'g-zen', title: 'Pausa Creativa', durationSec: 600, scene: 'garden', completedCount: 0, builtIn: true },
    { id: 'g-study', title: 'Viaggio di Studio', durationSec: 2700, scene: 'rocket', completedCount: 0, builtIn: true },
    { id: 'g-night', title: 'Turno al Faro', durationSec: 900, scene: 'lighthouse', completedCount: 0, builtIn: true },
    { id: 'g-brew', title: 'Pozione Serale', durationSec: 1200, scene: 'alchemy', completedCount: 0, builtIn: true },
  ];

  const DEFAULT_STATE = {
    scene: 'mine',
    mode: 'stopwatch',
    guardMode: 'strict',
    soundEnabled: true,
    showMs: true,
    activeGoalId: 'g-sprint',
    dailyTargetMin: 30,
    goals: DEFAULT_GOALS,
    history: [],
    unlockedBadges: [],
    visitedScenes: ['mine'],
    repairCount: 0,
    breakCount: 0,
    perfectSessions: 0,
    streakDays: 0,
    lastCompletedDate: null,
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return clone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return Object.assign(clone(DEFAULT_STATE), parsed, {
        goals: Array.isArray(parsed.goals) && parsed.goals.length ? parsed.goals : clone(DEFAULT_GOALS),
        history: Array.isArray(parsed.history) ? parsed.history.slice(0, 80) : [],
        unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
        visitedScenes: Array.isArray(parsed.visitedScenes) && parsed.visitedScenes.length ? parsed.visitedScenes : ['mine'],
      });
    } catch {
      return clone(DEFAULT_STATE);
    }
  }

  function save(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }

  function todayKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function yesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return todayKey(d);
  }

  window.ChronoStorage = {
    load,
    save,
    todayKey,
    yesterdayKey,
    defaultGoals: DEFAULT_GOALS,
  };
})();
