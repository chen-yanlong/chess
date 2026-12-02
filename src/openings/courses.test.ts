import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { COURSES } from './courses';
import { extractLines, fenAfter, formatMoves } from './tree';
import type { MoveNode } from './types';

function walkNodes(nodes: MoveNode[], visit: (node: MoveNode, game: Chess) => void, game = new Chess()) {
  for (const node of nodes) {
    const g = new Chess(game.fen());
    visit(node, g);
    const move = g.move(node.san);
    if (node.children) walkNodes(node.children, visit, g);
    expect(move).toBeTruthy();
  }
}

describe('courses', () => {
  it('every course thumbnail position is legal', () => {
    for (const course of COURSES) expect(() => fenAfter(course.moves), course.id).not.toThrow();
  });

  for (const course of COURSES.filter((c) => c.tree)) {
    describe(course.name, () => {
      const lines = extractLines(course.tree!);

      it('every line is legal and written in canonical SAN', () => {
        for (const line of lines) {
          const game = new Chess();
          line.nodes.forEach((node, ply) => {
            let san: string;
            try {
              san = game.move(node.san).san;
            } catch {
              throw new Error(`Illegal move ${node.san} at ply ${ply} in: ${line.id}`);
            }
            expect(san, `ply ${ply} in ${line.id}`).toBe(node.san);
          });
        }
      });

      it('every line ends on a move by the learner', () => {
        const learnerParity = course.side === 'white' ? 1 : 0;
        for (const line of lines) expect(line.nodes.length % 2, line.id).toBe(learnerParity);
      });

      it('learner moves never branch; opponent branches all have popularity', () => {
        const learnerTurn = course.side === 'white' ? 'w' : 'b';
        walkNodes(course.tree!, () => {}, new Chess());
        const check = (nodes: MoveNode[], game: Chess) => {
          if (game.turn() === learnerTurn) expect(nodes.length, game.fen()).toBe(1);
          else if (nodes.length > 1) for (const n of nodes) expect(n.pop, `${n.san} @ ${game.fen()}`).toBeDefined();
          for (const n of nodes) {
            const g = new Chess(game.fen());
            g.move(n.san);
            if (n.children) check(n.children, g);
          }
        };
        check(course.tree!, new Chess());
      });

      it('alternative and mistake moves are legal and differ from the book move', () => {
        walkNodes(course.tree!, (node, game) => {
          for (const san of [...Object.keys(node.alts ?? {}), ...Object.keys(node.mistakes ?? {})]) {
            const g = new Chess(game.fen());
            expect(() => g.move(san), `${san} instead of ${node.san}`).not.toThrow();
            expect(san).not.toBe(node.san);
          }
        });
      });

      it('line names are set', () => {
        for (const line of lines) expect(line.name, line.id).not.toBe('');
      });
    });
  }
});

describe('formatMoves', () => {
  it('numbers moves', () => {
    expect(formatMoves(['d4', 'd5', 'c4'])).toBe('1.d4 d5 2.c4');
    expect(formatMoves(['e6', 'Nc3'], 3)).toBe('2...e6 3.Nc3');
  });
});
