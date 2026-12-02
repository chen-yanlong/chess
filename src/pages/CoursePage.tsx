import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Board } from '../board/Board';
import { useLesson, type Mode } from '../lesson/useLesson';
import { extractLines, formatMoves, nameAt, siblingsAt } from '../openings/tree';
import type { Course, Line, MoveNode } from '../openings/types';
import { getCourseProgress, resetCourseProgress, type LineStatus } from '../progress';

const sideName = (white: boolean) => (white ? 'White' : 'Black');

function pickNextLine(lines: Line[], progress: Record<string, LineStatus>, after?: Line): Line {
  const order = after ? [...lines.slice(lines.indexOf(after) + 1), ...lines] : lines;
  return order.find((l) => !progress[l.id]) ?? order.find((l) => progress[l.id] !== 'learned') ?? order[0];
}

/** Random line, weighted by how often it occurs. Unlearned lines are favoured. */
function pickWeightedLine(lines: Line[], progress: Record<string, LineStatus>): Line {
  const weights = lines.map((l) => l.frequency * (progress[l.id] === 'learned' ? 0.25 : 1));
  let r = Math.random() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lines.length; i++) if ((r -= weights[i]) <= 0) return lines[i];
  return lines[lines.length - 1];
}

export function CoursePage({ course }: { course: Course }) {
  const lines = useMemo(() => extractLines(course.tree!), [course]);
  const [progressVersion, setProgressVersion] = useState(0);
  const progress = useMemo(() => getCourseProgress(course.id), [course.id, progressVersion]);
  const bumpProgress = useCallback(() => setProgressVersion((v) => v + 1), []);
  const lesson = useLesson(course, bumpProgress);
  const [tab, setTab] = useState<'lesson' | 'lines'>('lesson');
  const [orientation, setOrientation] = useState(course.side);

  const learnerIsWhite = course.side === 'white';
  const learned = lines.filter((l) => progress[l.id] === 'learned').length;

  // Start with the first line that hasn't been studied yet.
  useEffect(() => {
    lesson.start(pickNextLine(lines, getCourseProgress(course.id)), 'learn');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.id]);

  // Arrow keys step through the moves.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') lesson.step(-1);
      if (e.key === 'ArrowRight') lesson.step(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lesson]);

  const line = lesson.line;
  if (!line) return null;

  const startLine = (l: Line, mode: Mode) => {
    lesson.start(l, mode);
    setTab('lesson');
  };

  /** Jump to the most common line where the opponent chose `alt` at `atPly` instead. */
  const switchBranch = (atPly: number, alt: MoveNode) => {
    const prefix = line.nodes.slice(0, atPly).map((n) => n.san);
    const target = lines.find(
      (l) => l.nodes[atPly]?.san === alt.san && prefix.every((san, i) => l.nodes[i].san === san),
    );
    if (target) lesson.start(target, lesson.mode, atPly);
  };

  const showArrow = lesson.learnerTurn && lesson.reveal && !lesson.reviewing && lesson.expected;
  const variation = nameAt(line, lesson.shownPly) || course.name;
  const lastIdx = lesson.ply - 1;
  const lastNode = lastIdx >= 0 ? line.nodes[lastIdx] : null;
  const lastWasLearner = lastIdx >= 0 && lesson.isLearnerPly(lastIdx);
  const lastSiblings = lastNode && !lastWasLearner ? siblingsAt(course.tree!, line, lastIdx) : [];
  const nextNode = lesson.learnerTurn ? line.nodes[lesson.ply] : null;

  return (
    <div className="course">
      <header className="course__top">
        <a className="back" href="#/">
          ← All openings
        </a>
        <h1>{course.name}</h1>
        <span className="muted">
          {learned}/{lines.length} lines learned
        </span>
      </header>

      <div className="course__main">
        <div className="board-col">
          <div className="player-tag">{sideName(!learnerIsWhite)} · Opponent</div>
          <Board
            fen={lesson.fen}
            orientation={orientation}
            movableColor={lesson.reviewing ? undefined : course.side}
            lastMove={lesson.lastMove}
            animateKey={lesson.animateKey}
            badge={lesson.badge}
            arrows={showArrow ? [{ from: lesson.expected!.from, to: lesson.expected!.to }] : []}
            onMove={lesson.tryMove}
          />
          <div className="player-tag">{sideName(learnerIsWhite)} · You</div>
        </div>

        <aside className="panel">
          <div className="tabs">
            <button className={tab === 'lesson' ? 'active' : ''} onClick={() => setTab('lesson')}>
              Lesson
            </button>
            <button className={tab === 'lines' ? 'active' : ''} onClick={() => setTab('lines')}>
              Lines ({lines.length})
            </button>
          </div>

          {tab === 'lesson' ? (
            <div className="panel__body">
              <div className="lesson-head">
                <div>
                  <div className="eyebrow">{line.name}</div>
                  <h2>{variation}</h2>
                </div>
                <div className="segmented segmented--small">
                  {(['learn', 'practice'] as Mode[]).map((m) => (
                    <button
                      key={m}
                      className={lesson.mode === m ? 'active' : ''}
                      onClick={() => lesson.start(line, m)}
                      title={m === 'learn' ? 'Arrows and explanations for every move' : 'Play from memory'}
                    >
                      {m === 'learn' ? 'Learn' : 'Practice'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="line-progress">
                <div style={{ width: `${(lesson.ply / lesson.total) * 100}%` }} />
              </div>

              <div className="coach">
                {lesson.ply === 0 && !lesson.learnerTurn && <Bubble tone="neutral">{sideName(!learnerIsWhite)} starts…</Bubble>}

                {lastNode && (
                  <Bubble tone={lastWasLearner ? 'good' : 'neutral'}>
                    <strong>
                      {lastWasLearner ? '✓ ' : `${sideName(!learnerIsWhite)} played `}
                      {formatMoves([lastNode.san], lastIdx)}
                      {lastWasLearner ? '. Correct!' : ''}
                    </strong>
                    <p>{lastNode.text}</p>
                    {lastSiblings.length > 1 && (
                      <ReplyOptions
                        siblings={lastSiblings}
                        chosen={lastNode.san}
                        ply={lastIdx}
                        onPick={(n) => switchBranch(lastIdx, n)}
                      />
                    )}
                  </Bubble>
                )}

                {lesson.feedback && lesson.learnerTurn && (
                  <Bubble tone={lesson.feedback.kind === 'alt' ? 'warn' : 'bad'}>
                    <strong>
                      {lesson.feedback.kind === 'alt' ? 'Good idea, but…' : 'Not quite'} ({lesson.feedback.san})
                    </strong>
                    <p>{lesson.feedback.text}</p>
                  </Bubble>
                )}

                {nextNode && lesson.expected && (
                  <Bubble tone="you">
                    {lesson.reveal ? (
                      <>
                        <strong>Your move: play {formatMoves([nextNode.san], lesson.ply)}</strong>
                        <p>{nextNode.text}</p>
                      </>
                    ) : (
                      <>
                        <strong>Your move. What’s the best move for {sideName(learnerIsWhite)}?</strong>
                        <p className="muted">Play it from memory. Use a hint if you’re stuck (the line won’t count as learned).</p>
                        <button className="btn btn--ghost" onClick={lesson.showHint}>
                          💡 Show hint
                        </button>
                      </>
                    )}
                  </Bubble>
                )}

                {!lesson.complete && !lesson.learnerTurn && lesson.ply > 0 && (
                  <div className="thinking muted">{sideName(!learnerIsWhite)} is thinking…</div>
                )}

                {lesson.complete && (
                  <Bubble tone="done">
                    <strong>
                      {lesson.result === 'learned'
                        ? '🏆 Line learned!'
                        : lesson.mode === 'learn'
                          ? '🎉 Line complete!'
                          : `Line complete with ${lesson.mistakes} mistake${lesson.mistakes === 1 ? '' : 's'}${lesson.hintsUsed ? ` and ${lesson.hintsUsed} hint${lesson.hintsUsed === 1 ? '' : 's'}` : ''}.`}
                    </strong>
                    <p>
                      {lesson.result === 'learned'
                        ? 'You played every move from memory. On to the next one.'
                        : lesson.mode === 'learn'
                          ? 'Now play it from memory in Practice mode to mark it as learned.'
                          : 'Play it again without mistakes or hints to mark it as learned.'}
                    </p>
                    <div className="btn-row">
                      {lesson.result !== 'learned' && (
                        <button className="btn btn--primary" onClick={() => lesson.start(line, 'practice')}>
                          Practice this line
                        </button>
                      )}
                      <button
                        className={`btn ${lesson.result === 'learned' ? 'btn--primary' : ''}`}
                        onClick={() => lesson.start(pickNextLine(lines, progress, line), 'learn')}
                      >
                        Next line →
                      </button>
                      <button className="btn" onClick={() => lesson.start(pickWeightedLine(lines, progress), 'practice')}>
                        🎲 Random opponent
                      </button>
                    </div>
                  </Bubble>
                )}
              </div>

              <MoveList sans={lesson.sans} current={lesson.shownPly} onSelect={lesson.goTo} />

              <div className="controls">
                <button className="btn btn--icon" title="First move" onClick={() => lesson.goTo(0)}>
                  ⏮
                </button>
                <button className="btn btn--icon" title="Previous (←)" onClick={() => lesson.step(-1)}>
                  ◀
                </button>
                <button className="btn btn--icon" title="Next (→)" onClick={() => lesson.step(1)}>
                  ▶
                </button>
                <button className="btn btn--icon" title="Current position" onClick={() => lesson.goTo(lesson.ply)}>
                  ⏭
                </button>
                <span className="spacer" />
                <button
                  className="btn btn--icon"
                  title="Flip board"
                  onClick={() => setOrientation((o) => (o === 'white' ? 'black' : 'white'))}
                >
                  ⇅
                </button>
                <button className="btn" onClick={() => lesson.start(line, lesson.mode)}>
                  ↺ Restart
                </button>
              </div>
            </div>
          ) : (
            <LinesList
              lines={lines}
              progress={progress}
              current={line}
              onStart={startLine}
              onRandom={() => startLine(pickWeightedLine(lines, progress), 'practice')}
              onReset={() => {
                if (confirm('Reset your progress for this course?')) {
                  resetCourseProgress(course.id);
                  bumpProgress();
                }
              }}
            />
          )}
        </aside>
      </div>
    </div>
  );
}

function Bubble({ tone, children }: { tone: 'neutral' | 'good' | 'bad' | 'warn' | 'you' | 'done'; children: React.ReactNode }) {
  return <div className={`bubble bubble--${tone}`}>{children}</div>;
}

function ReplyOptions({
  siblings,
  chosen,
  ply,
  onPick,
}: {
  siblings: MoveNode[];
  chosen: string;
  ply: number;
  onPick: (n: MoveNode) => void;
}) {
  const sorted = [...siblings].sort((a, b) => (b.pop ?? 0) - (a.pop ?? 0));
  return (
    <div className="replies">
      <div className="replies__title">How often each reply is played here (click one to practice against it):</div>
      {sorted.map((n) => (
        <button
          key={n.san}
          className={`reply ${n.san === chosen ? 'reply--chosen' : ''}`}
          onClick={() => n.san !== chosen && onPick(n)}
          disabled={n.san === chosen}
        >
          <span className="reply__move">{formatMoves([n.san], ply)}</span>
          <span className="reply__name">{n.name ?? ''}</span>
          <span className="reply__bar">
            <span style={{ width: `${n.pop ?? 0}%` }} />
          </span>
          <span className="reply__pct">{n.pop ?? '?'}%</span>
        </button>
      ))}
    </div>
  );
}

function MoveList({ sans, current, onSelect }: { sans: string[]; current: number; onSelect: (ply: number) => void }) {
  const rows: { n: number; w?: string; b?: string }[] = [];
  for (let i = 0; i < sans.length; i += 2) rows.push({ n: i / 2 + 1, w: sans[i], b: sans[i + 1] });
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.scrollTo({ top: ref.current.scrollHeight });
  }, [sans.length]);
  if (rows.length === 0) return null;
  return (
    <div className="movelist" ref={ref}>
      {rows.map((r, i) => (
        <div key={r.n} className={`movelist__row ${i % 2 ? 'alt' : ''}`}>
          <span className="movelist__num">{r.n}.</span>
          <button className={current === i * 2 + 1 ? 'active' : ''} onClick={() => onSelect(i * 2 + 1)}>
            {r.w}
          </button>
          {r.b && (
            <button className={current === i * 2 + 2 ? 'active' : ''} onClick={() => onSelect(i * 2 + 2)}>
              {r.b}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

function LinesList({
  lines,
  progress,
  current,
  onStart,
  onRandom,
  onReset,
}: {
  lines: Line[];
  progress: Record<string, LineStatus>;
  current: Line;
  onStart: (l: Line, m: Mode) => void;
  onRandom: () => void;
  onReset: () => void;
}) {
  // Moves 1.d4 d5 2.c4 are shared by every line, so show only what comes after.
  const shared = (() => {
    let n = 0;
    while (lines.every((l) => l.nodes[n] && l.nodes[n].san === lines[0].nodes[n].san)) n++;
    return n;
  })();
  return (
    <div className="panel__body">
      <p className="muted small">
        Lines are ordered main line first; the % shows how often you’ll meet each one. Finish a line in <b>Learn</b>, then play it from memory in{' '}
        <b>Practice</b> to mark it learned.
      </p>
      <button className="btn btn--primary btn--block" onClick={onRandom}>
        🎲 Practice a random line (weighted by popularity)
      </button>
      <ul className="lines">
        {lines.map((l) => {
          const status = progress[l.id] ?? 'new';
          return (
            <li key={l.id} className={`line ${l === current ? 'line--current' : ''}`}>
              <span className={`status status--${status}`} title={status} />
              <div className="line__info">
                <div className="line__name">{l.name}</div>
                <div className="line__moves muted">
                  {formatMoves(
                    l.nodes.slice(shared, shared + 6).map((n) => n.san),
                    shared,
                  )}
                  {l.nodes.length > shared + 6 ? ' …' : ''}
                </div>
              </div>
              <span className="line__freq muted" title="How often you'll face this line">
                {(l.frequency * 100).toFixed(l.frequency < 0.1 ? 1 : 0)}%
              </span>
              <div className="line__actions">
                <button className="btn btn--small" onClick={() => onStart(l, 'learn')}>
                  Learn
                </button>
                <button className="btn btn--small" onClick={() => onStart(l, 'practice')}>
                  Practice
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <button className="btn btn--ghost btn--small" onClick={onReset}>
        Reset progress
      </button>
    </div>
  );
}
