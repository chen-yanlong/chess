// Per-line progress, kept in the browser's localStorage.
// "seen" = finished in Learn mode; "learned" = played from memory in Practice mode with no mistakes or hints.
export type LineStatus = 'new' | 'seen' | 'learned';

const KEY = 'chess-openings-progress-v1';
type Store = Record<string, Record<string, LineStatus>>;

function load(): Store {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Store;
  } catch (err) {
    console.warn('Could not read progress, starting fresh:', err);
    return {};
  }
}

function save(store: Store) {
  try {
    localStorage.setItem(KEY, JSON.stringify(store));
  } catch (err) {
    console.warn('Could not save progress:', err);
  }
}

export function getCourseProgress(courseId: string): Record<string, LineStatus> {
  return load()[courseId] ?? {};
}

export function setLineStatus(courseId: string, lineId: string, status: LineStatus) {
  const store = load();
  const course = (store[courseId] ??= {});
  // Never downgrade a learned line.
  if (course[lineId] === 'learned' && status !== 'learned') return;
  course[lineId] = status;
  save(store);
}

export function resetCourseProgress(courseId: string) {
  const store = load();
  delete store[courseId];
  save(store);
}
