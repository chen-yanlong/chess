export type Side = 'white' | 'black';

/**
 * One move in an opening tree.
 * `text` explains the move. For your own moves it is shown as the lesson
 * ("why this move"); for the opponent's moves it explains what they are up to.
 */
export interface MoveNode {
  san: string;
  text: string;
  /** Variation name that starts with this move, e.g. "Slav Defense". */
  name?: string;
  /** Approximate share (%) of games where this reply is chosen among its siblings. */
  pop?: number;
  /** Plausible alternative moves for the learner: SAN -> why the course prefers the main move. */
  alts?: Record<string, string>;
  /** Tempting mistakes for the learner: SAN -> what goes wrong. */
  mistakes?: Record<string, string>;
  children?: MoveNode[];
}

export interface Course {
  id: string;
  name: string;
  side: Side;
  description: string;
  tags: string[];
  /** Lower = more popular. Approximate ordering across online and master play. */
  popularityRank: number;
  /** SAN moves (space separated) that define the opening, used for the card thumbnail. */
  moves: string;
  /** Present only for courses that are ready to play. */
  tree?: MoveNode[];
}

/** A full path from the starting position to a leaf of the tree. */
export interface Line {
  id: string;
  name: string;
  nodes: MoveNode[];
  /** Product of `pop` values along the path, i.e. how often you'll face this line (0-1). */
  frequency: number;
}
