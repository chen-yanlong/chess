import { useMemo, useState } from 'react';
import { Board } from '../board/Board';
import { COURSES } from '../openings/courses';
import { extractLines, fenAfter } from '../openings/tree';
import type { Course } from '../openings/types';
import { getCourseProgress } from '../progress';

type SortKey = 'popularity' | 'name' | 'progress';
type SideFilter = 'all' | 'white' | 'black';

function courseStats(course: Course) {
  if (!course.tree) return null;
  const lines = extractLines(course.tree);
  const progress = getCourseProgress(course.id);
  const learned = lines.filter((l) => progress[l.id] === 'learned').length;
  return { total: lines.length, learned };
}

export function Home() {
  const [sort, setSort] = useState<SortKey>('popularity');
  const [side, setSide] = useState<SideFilter>('all');

  const cards = useMemo(() => {
    const withStats = COURSES.map((c) => ({ course: c, stats: courseStats(c), fen: fenAfter(c.moves) }));
    const filtered = withStats.filter((c) => side === 'all' || c.course.side === side);
    return filtered.sort((a, b) => {
      // Playable courses always come first.
      const avail = Number(!!b.course.tree) - Number(!!a.course.tree);
      if (avail !== 0) return avail;
      if (sort === 'name') return a.course.name.localeCompare(b.course.name);
      if (sort === 'progress') {
        const pa = a.stats ? a.stats.learned / a.stats.total : -1;
        const pb = b.stats ? b.stats.learned / b.stats.total : -1;
        if (pb !== pa) return pb - pa;
      }
      return a.course.popularityRank - b.course.popularityRank;
    });
  }, [sort, side]);

  const totals = cards.reduce(
    (acc, c) => (c.stats ? { learned: acc.learned + c.stats.learned, total: acc.total + c.stats.total } : acc),
    { learned: 0, total: 0 },
  );

  return (
    <div className="home">
      <header className="home__header">
        <div>
          <h1>Opening Trainer</h1>
          <p className="muted">Learn an opening line by line. You play your side’s moves and the board answers with real theory.</p>
        </div>
        <div className="stat">
          <span className="stat__value">
            {totals.learned}/{totals.total}
          </span>
          <span className="stat__label">lines learned</span>
        </div>
      </header>

      <div className="toolbar">
        <div className="segmented" role="tablist" aria-label="Filter by side">
          {(['all', 'white', 'black'] as SideFilter[]).map((s) => (
            <button key={s} className={side === s ? 'active' : ''} onClick={() => setSide(s)}>
              {s === 'all' ? 'All' : s === 'white' ? 'White' : 'Black'}
            </button>
          ))}
        </div>
        <label className="select">
          Sort:
          <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
            <option value="popularity">Popularity</option>
            <option value="name">Name</option>
            <option value="progress">Progress</option>
          </select>
        </label>
      </div>

      <div className="grid">
        {cards.map(({ course, stats, fen }) => {
          const available = !!course.tree;
          const pct = stats ? Math.round((stats.learned / stats.total) * 100) : 0;
          return (
            <a
              key={course.id}
              className={`card ${available ? '' : 'card--locked'}`}
              href={available ? `#/course/${course.id}` : undefined}
              aria-disabled={!available}
            >
              <div className="card__board">
                <Board fen={fen} orientation={course.side} showCoordinates={false} />
                <span className="card__rank">#{course.popularityRank}</span>
                {!available && <span className="card__soon">Coming soon</span>}
              </div>
              <div className="card__body">
                <div className="card__title">
                  <h3>{course.name}</h3>
                  <span className={`side-pill side-pill--${course.side}`}>{course.side === 'white' ? 'White' : 'Black'}</span>
                </div>
                <p className="muted card__desc">{course.description}</p>
                <div className="tags">
                  {course.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
                {stats && (
                  <div className="progress">
                    <div className="progress__bar">
                      <div style={{ width: `${pct}%` }} />
                    </div>
                    <span className="muted">
                      {stats.learned}/{stats.total} lines learned
                    </span>
                  </div>
                )}
              </div>
            </a>
          );
        })}
      </div>
      <p className="footnote muted">
        Popularity ranks are approximate, based on how often each opening shows up in online and master games.
      </p>
    </div>
  );
}
