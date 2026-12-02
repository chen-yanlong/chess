import { Chess, type Move, type Square } from 'chess.js';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { sounds } from '../board/sound';
import type { Course, Line } from '../openings/types';
import { setLineStatus, type LineStatus } from '../progress';

export type Mode = 'learn' | 'practice';

/** Coach message about the learner's last attempt. */
export type Feedback = { kind: 'wrong' | 'alt'; san: string; text: string } | null;

/** Short-lived ✓ / ✕ marker on the board. */
export type Badge = { kind: 'correct' | 'wrong'; square: Square } | null;

const OPPONENT_DELAY_MS = 650;
const WRONG_FLASH_MS = 900;

/** Replay a line once so every position and move along it is available. */
function replay(line: Line) {
  const game = new Chess();
  const fens = [game.fen()];
  const moves: Move[] = [];
  for (const node of line.nodes) {
    moves.push(game.move(node.san));
    fens.push(game.fen());
  }
  return { fens, moves };
}

export function useLesson(course: Course, onProgress: () => void) {
  const learnerColor = course.side;
  const [line, setLine] = useState<Line | null>(null);
  const [mode, setMode] = useState<Mode>('learn');
  const [ply, setPly] = useState(0);
  const [viewPly, setViewPly] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [badge, setBadge] = useState<Badge>(null);
  const [mistakes, setMistakes] = useState(0);
  /** Number of hints used this run (any hint means the line doesn't count as learned). */
  const [hintsUsed, setHintsUsed] = useState(0);
  /** The ply whose move the hint currently reveals; a hint only applies to that one move. */
  const [hintPly, setHintPly] = useState<number | null>(null);
  /** False when the run started mid-line (e.g. switching branch), which doesn't count towards "learned". */
  const [fullRun, setFullRun] = useState(true);
  const [animateKey, setAnimateKey] = useState(0);
  const [result, setResult] = useState<LineStatus | null>(null);

  const played = useMemo(() => (line ? replay(line) : null), [line]);
  const total = line?.nodes.length ?? 0;
  const complete = !!line && ply >= total;
  const isLearnerPly = (p: number) => (p % 2 === 0) === (learnerColor === 'white');
  const learnerTurn = !!line && !complete && isLearnerPly(ply);

  const start = useCallback((next: Line, nextMode: Mode, fromPly = 0) => {
    setLine(next);
    setMode(nextMode);
    setPly(fromPly);
    setViewPly(null);
    setFeedback(null);
    setBadge(null);
    setMistakes(0);
    setHintsUsed(0);
    setHintPly(null);
    setFullRun(fromPly === 0);
    setResult(null);
    setAnimateKey(0);
  }, []);

  // Opponent replies automatically.
  useEffect(() => {
    if (!line || !played || complete || isLearnerPly(ply)) return;
    const t = setTimeout(() => {
      const mv = played.moves[ply];
      (mv.captured ? sounds.capture : sounds.move)();
      setPly(ply + 1);
      setViewPly(null);
      setBadge(null);
      setAnimateKey((k) => k + 1);
    }, OPPONENT_DELAY_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [line, played, ply, complete]);

  // Record the result when a line is finished.
  useEffect(() => {
    if (!line || !complete || result) return;
    const status: LineStatus =
      mode === 'practice' && fullRun && mistakes === 0 && hintsUsed === 0 ? 'learned' : 'seen';
    setLineStatus(course.id, line.id, status);
    setResult(status);
    sounds.complete();
    onProgress();
  }, [line, complete, result, mode, fullRun, mistakes, hintsUsed, course.id, onProgress]);

  // The ✕ marker only flashes briefly.
  useEffect(() => {
    if (badge?.kind !== 'wrong') return;
    const t = setTimeout(() => setBadge(null), WRONG_FLASH_MS);
    return () => clearTimeout(t);
  }, [badge]);

  const tryMove = useCallback(
    (from: Square, to: Square) => {
      if (!line || !played || !learnerTurn) return;
      const game = new Chess(played.fens[ply]);
      let mv: Move;
      try {
        mv = game.move({ from, to, promotion: 'q' });
      } catch (err) {
        console.warn('Board offered an illegal move', from, to, err);
        return;
      }
      const node = line.nodes[ply];
      if (mv.san === node.san) {
        (mv.captured ? sounds.capture : sounds.move)();
        setFeedback(null);
        setBadge({ kind: 'correct', square: to });
        setPly(ply + 1);
        setAnimateKey(0);
        return;
      }
      sounds.wrong();
      setBadge({ kind: 'wrong', square: to });
      const altText = node.alts?.[mv.san];
      if (altText) {
        setFeedback({ kind: 'alt', san: mv.san, text: altText });
        return;
      }
      setMistakes((m) => m + 1);
      setFeedback({
        kind: 'wrong',
        san: mv.san,
        text: node.mistakes?.[mv.san] ?? 'That’s not the book move here. Think about the idea of the position and try again.',
      });
    },
    [line, played, ply, learnerTurn],
  );

  const showHint = useCallback(() => {
    if (hintPly === ply) return;
    setHintPly(ply);
    setHintsUsed((n) => n + 1);
  }, [hintPly, ply]);

  const step = useCallback(
    (delta: number) => {
      const current = viewPly ?? ply;
      const next = Math.max(0, Math.min(ply, current + delta));
      setViewPly(next === ply ? null : next);
    },
    [viewPly, ply],
  );

  const shownPly = viewPly ?? ply;
  const reveal = mode === 'learn' || hintPly === ply;
  const expected = learnerTurn && played ? played.moves[ply] : null;

  return {
    line,
    mode,
    ply,
    total,
    complete,
    learnerTurn,
    feedback,
    badge: viewPly === null ? badge : null,
    mistakes,
    hintsUsed,
    result,
    reveal,
    expected,
    shownPly,
    reviewing: viewPly !== null,
    fen: played ? played.fens[shownPly] : new Chess().fen(),
    lastMove: played && shownPly > 0 ? played.moves[shownPly - 1] : null,
    sans: played ? played.moves.slice(0, ply).map((m) => m.san) : [],
    animateKey: viewPly === null ? animateKey : 0,
    isLearnerPly,
    start,
    tryMove,
    showHint,
    step,
    goTo: (p: number) => setViewPly(p >= ply ? null : Math.max(0, p)),
  };
}
