// Safe Yandex Metrica (Counter ID 116689036) conversion goal tracker
// Tracks form submissions and messenger/phone clicks without throwing if ad-blocked.

export const YM_COUNTER_ID = 116689036;

export function trackGoal(goalName, params) {
  if (typeof window === 'undefined' || !goalName) return;
  try {
    if (typeof window.ym === 'function') {
      if (params) {
        window.ym(YM_COUNTER_ID, 'reachGoal', goalName, params);
      } else {
        window.ym(YM_COUNTER_ID, 'reachGoal', goalName);
      }
    }
  } catch {
    // Ignore analytics errors so user actions are never interrupted
  }
}
