import { Chess, type Square } from 'chess.js';
import { useEffect, useMemo, useRef, useState } from 'react';
import { PIECE_IMAGES } from './pieces';
import type { Side } from '../openings/types';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

export interface Arrow {
  from: Square;
  to: Square;
  color?: string;
}

export type SquareBadge = { square: Square; kind: 'correct' | 'wrong' };

interface BoardProps {
  fen: string;
  orientation?: Side;
  /** Which side the user may move. Omit for a read-only board. */
  movableColor?: Side;
  lastMove?: { from: Square; to: Square } | null;
  arrows?: Arrow[];
  badge?: SquareBadge | null;
  /** Bumped whenever the last move should slide into place. */
  animateKey?: number;
  showCoordinates?: boolean;
  onMove?: (from: Square, to: Square) => void;
}

function squareAt(fileIdx: number, rankIdx: number): Square {
  return `${FILES[fileIdx]}${rankIdx + 1}` as Square;
}

/** Board-space (0-7, top-left origin) position of a square for an orientation. */
function toXY(square: Square, orientation: Side) {
  const f = FILES.indexOf(square[0]);
  const r = Number(square[1]) - 1;
  return orientation === 'white' ? { x: f, y: 7 - r } : { x: 7 - f, y: r };
}

function isLight(square: Square) {
  const f = FILES.indexOf(square[0]);
  const r = Number(square[1]) - 1;
  return (f + r) % 2 === 1;
}

export function Board({
  fen,
  orientation = 'white',
  movableColor,
  lastMove,
  arrows = [],
  badge,
  animateKey,
  showCoordinates = true,
  onMove,
}: BoardProps) {
  const game = useMemo(() => new Chess(fen), [fen]);
  const boardRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Square | null>(null);
  const [drag, setDrag] = useState<{ from: Square; x: number; y: number; started: boolean } | null>(null);

  // Clear selection whenever the position changes.
  useEffect(() => setSelected(null), [fen]);

  const turnColor = game.turn() === 'w' ? 'white' : 'black';
  const canMove = !!movableColor && movableColor === turnColor && !!onMove;

  const targets = useMemo(() => {
    if (!selected || !canMove) return new Set<string>();
    return new Set(game.moves({ square: selected, verbose: true }).map((m) => m.to));
  }, [game, selected, canMove]);

  const checkSquare = useMemo(() => {
    if (!game.inCheck()) return null;
    const color = game.turn();
    for (const row of game.board()) for (const p of row) if (p && p.type === 'k' && p.color === color) return p.square;
    return null;
  }, [game]);

  function ownPieceOn(square: Square) {
    const p = game.get(square);
    return !!p && canMove && (p.color === 'w' ? 'white' : 'black') === movableColor;
  }

  function squareFromPoint(clientX: number, clientY: number): Square | null {
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const x = Math.floor(((clientX - rect.left) / rect.width) * 8);
    const y = Math.floor(((clientY - rect.top) / rect.height) * 8);
    if (x < 0 || x > 7 || y < 0 || y > 7) return null;
    return orientation === 'white' ? squareAt(x, 7 - y) : squareAt(7 - x, y);
  }

  function tryMove(from: Square, to: Square) {
    setSelected(null);
    if (from === to) return;
    const legal = game.moves({ square: from, verbose: true }).some((m) => m.to === to);
    if (legal) onMove?.(from, to);
  }

  function handlePointerDown(e: React.PointerEvent) {
    if (e.button !== 0) return;
    const sq = squareFromPoint(e.clientX, e.clientY);
    if (!sq) return;
    if (selected && targets.has(sq)) {
      tryMove(selected, sq);
      return;
    }
    if (ownPieceOn(sq)) {
      setSelected(sq);
      setDrag({ from: sq, x: e.clientX, y: e.clientY, started: false });
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    } else {
      setSelected(null);
    }
  }

  function handlePointerMove(e: React.PointerEvent) {
    if (!drag) return;
    const moved = Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 4;
    setDrag({ ...drag, x: e.clientX, y: e.clientY, started: drag.started || moved });
  }

  function handlePointerUp(e: React.PointerEvent) {
    if (!drag) return;
    const sq = squareFromPoint(e.clientX, e.clientY);
    if (drag.started && sq) tryMove(drag.from, sq);
    setDrag(null);
  }

  const squares: Square[] = [];
  for (let y = 0; y < 8; y++)
    for (let x = 0; x < 8; x++) squares.push(orientation === 'white' ? squareAt(x, 7 - y) : squareAt(7 - x, y));

  const rect = boardRef.current?.getBoundingClientRect();
  const sqSize = rect ? rect.width / 8 : 0;
  const animFrom = lastMove && animateKey ? toXY(lastMove.from, orientation) : null;
  const animTo = lastMove && animateKey ? toXY(lastMove.to, orientation) : null;

  return (
    <div
      ref={boardRef}
      className={`board ${canMove ? 'board--interactive' : ''}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => setDrag(null)}
      onContextMenu={(e) => e.preventDefault()}
    >
      {squares.map((sq) => {
        const { x, y } = toXY(sq, orientation);
        const light = isLight(sq);
        const piece = game.get(sq);
        const highlighted = lastMove && (lastMove.from === sq || lastMove.to === sq);
        const isDragging = drag?.started && drag.from === sq;
        const animating = animFrom && animTo && lastMove!.to === sq;
        const showRank = showCoordinates && x === 0;
        const showFile = showCoordinates && y === 7;
        return (
          <div
            key={sq}
            className={[
              'sq',
              light ? 'sq--light' : 'sq--dark',
              highlighted ? 'sq--last' : '',
              selected === sq ? 'sq--selected' : '',
              checkSquare === sq ? 'sq--check' : '',
              badge?.square === sq && badge.kind === 'wrong' ? 'sq--wrong' : '',
            ].join(' ')}
            style={{ left: `${x * 12.5}%`, top: `${y * 12.5}%` }}
          >
            {showRank && <span className="coord coord--rank">{sq[1]}</span>}
            {showFile && <span className="coord coord--file">{sq[0]}</span>}
            {piece && (
              <div
                key={animating ? `anim-${animateKey}` : 'static'}
                className={`piece ${isDragging ? 'piece--ghost' : ''} ${animating ? 'piece--slide' : ''}`}
                style={{
                  backgroundImage: `url("${PIECE_IMAGES[piece.color + piece.type]}")`,
                  ...(animating
                    ? ({
                        '--dx': `${(animFrom!.x - animTo!.x) * 100}%`,
                        '--dy': `${(animFrom!.y - animTo!.y) * 100}%`,
                      } as React.CSSProperties)
                    : {}),
                }}
              />
            )}
            {targets.has(sq) && <div className={piece ? 'hint hint--capture' : 'hint hint--dot'} />}
            {badge?.square === sq && (
              <div className={`badge badge--${badge.kind}`}>{badge.kind === 'correct' ? '✓' : '✕'}</div>
            )}
          </div>
        );
      })}

      <ArrowLayer arrows={arrows} orientation={orientation} />

      {drag?.started && (
        <div
          className="piece piece--drag"
          style={{
            width: sqSize,
            height: sqSize,
            left: drag.x - (rect?.left ?? 0) - sqSize / 2,
            top: drag.y - (rect?.top ?? 0) - sqSize / 2,
            backgroundImage: `url("${PIECE_IMAGES[(() => {
              const p = game.get(drag.from);
              return p ? p.color + p.type : '';
            })()]}")`,
          }}
        />
      )}
    </div>
  );
}

function ArrowLayer({ arrows, orientation }: { arrows: Arrow[]; orientation: Side }) {
  if (arrows.length === 0) return null;
  return (
    <svg className="arrows" viewBox="0 0 8 8" aria-hidden>
      {arrows.map((a, i) => {
        const from = toXY(a.from, orientation);
        const to = toXY(a.to, orientation);
        const x1 = from.x + 0.5, y1 = from.y + 0.5, x2 = to.x + 0.5, y2 = to.y + 0.5;
        const dx = x2 - x1, dy = y2 - y1;
        const len = Math.hypot(dx, dy);
        const ux = dx / len, uy = dy / len;
        const head = 0.42, half = 0.27, shaft = 0.1;
        const bx = x2 - ux * head, by = y2 - uy * head;
        const sx = x1 + ux * 0.3, sy = y1 + uy * 0.3;
        const px = -uy, py = ux;
        const points = [
          [sx + px * shaft, sy + py * shaft],
          [bx + px * shaft, by + py * shaft],
          [bx + px * half, by + py * half],
          [x2, y2],
          [bx - px * half, by - py * half],
          [bx - px * shaft, by - py * shaft],
          [sx - px * shaft, sy - py * shaft],
        ]
          .map((p) => p.join(','))
          .join(' ');
        return <polygon key={i} points={points} fill={a.color ?? 'rgba(255, 170, 0, 0.85)'} />;
      })}
    </svg>
  );
}
