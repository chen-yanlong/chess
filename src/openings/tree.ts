import { Chess } from 'chess.js';
import type { Line, MoveNode } from './types';

const byPopularity = (a: MoveNode, b: MoveNode) => (b.pop ?? 0) - (a.pop ?? 0);

/**
 * Expand a move tree into every root-to-leaf line.
 * Lines are ordered depth-first with the most popular reply at each branch first,
 * so the course starts with the main line and related lines stay together.
 */
export function extractLines(tree: MoveNode[]): Line[] {
  const lines: Line[] = [];

  function walk(node: MoveNode, path: MoveNode[], freq: number, name: string) {
    const nextPath = [...path, node];
    const nextFreq = freq * (node.pop !== undefined ? node.pop / 100 : 1);
    const nextName = node.name ?? name;
    if (!node.children || node.children.length === 0) {
      lines.push({
        id: nextPath.map((n) => n.san).join(' '),
        name: nextName,
        nodes: nextPath,
        frequency: nextFreq,
      });
      return;
    }
    for (const child of [...node.children].sort(byPopularity)) walk(child, nextPath, nextFreq, nextName);
  }

  for (const root of [...tree].sort(byPopularity)) walk(root, [], 1, '');
  return lines;
}

/** Variation name in effect after `ply` moves of a line. */
export function nameAt(line: Line, ply: number): string {
  let name = '';
  for (let i = 0; i < ply && i < line.nodes.length; i++) name = line.nodes[i].name ?? name;
  return name;
}

/** Sibling moves of the node at `ply` (the other choices that existed at that point). */
export function siblingsAt(tree: MoveNode[], line: Line, ply: number): MoveNode[] {
  let options = tree;
  for (let i = 0; i < ply; i++) {
    const node = options.find((n) => n.san === line.nodes[i].san);
    if (!node) throw new Error(`Line ${line.id} diverges from tree at ply ${i}`);
    options = node.children ?? [];
  }
  return options;
}

/** Format moves as "1.d4 d5 2.c4". */
export function formatMoves(sans: string[], startPly = 0): string {
  return sans
    .map((san, i) => {
      const ply = startPly + i;
      if (ply % 2 === 0) return `${ply / 2 + 1}.${san}`;
      return i === 0 ? `${Math.floor(ply / 2) + 1}...${san}` : san;
    })
    .join(' ');
}

/** FEN after playing space-separated SAN moves from the start. Throws on illegal moves. */
export function fenAfter(moves: string): string {
  const game = new Chess();
  for (const san of moves.split(/\s+/).filter(Boolean)) game.move(san);
  return game.fen();
}
