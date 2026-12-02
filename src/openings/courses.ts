import { queensGambitTree } from '../../openings/white/queens-gambit';
import type { Course } from './types';

/**
 * All courses shown on the home page. Only courses with a `tree` are playable;
 * the rest are listed as "coming soon".
 * `popularityRank` is an approximate ordering by how often each opening appears in practice.
 */
export const COURSES: Course[] = [
  {
    id: 'sicilian', name: 'Sicilian Defense', side: 'black', popularityRank: 1, moves: 'e4 c5',
    description: 'The most popular answer to 1.e4. Fight for the center from the side and play for a win.',
    tags: ['Tactical', 'Aggressive'],
  },
  {
    id: 'queens-gambit', name: "Queen's Gambit", side: 'white', popularityRank: 2, moves: 'd4 d5 c4',
    description: 'Offer a pawn to win the center. Learn the main replies: the QGD, Slav, QGA and rarer tries, plus their traps.',
    tags: ['Positional', 'Classical'],
    tree: queensGambitTree,
  },
  {
    id: 'french', name: 'French Defense', side: 'black', popularityRank: 3, moves: 'e4 e6',
    description: 'A solid pawn chain with counterattacks against White\'s center.',
    tags: ['Positional', 'Defensive'],
  },
  {
    id: 'ruy-lopez', name: 'Ruy Lopez', side: 'white', popularityRank: 4, moves: 'e4 e5 Nf3 Nc6 Bb5',
    description: 'The "Spanish torture": long-term pressure against Black\'s e5 pawn.',
    tags: ['Positional', 'Classical'],
  },
  {
    id: 'italian', name: 'Italian Game', side: 'white', popularityRank: 5, moves: 'e4 e5 Nf3 Nc6 Bc4',
    description: 'Quick development aimed at f7. Great for beginners and grandmasters alike.',
    tags: ['Tactical', 'Easy'],
  },
  {
    id: 'caro-kann', name: 'Caro-Kann Defense', side: 'black', popularityRank: 6, moves: 'e4 c6',
    description: 'A rock-solid defense with a healthy pawn structure.',
    tags: ['Positional', 'Defensive'],
  },
  {
    id: 'kings-indian', name: "King's Indian Defense", side: 'black', popularityRank: 7, moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6',
    description: 'Let White take the center, then attack it, often with a kingside pawn storm.',
    tags: ['Tactical', 'Aggressive'],
  },
  {
    id: 'london', name: 'London System', side: 'white', popularityRank: 8, moves: 'd4 d5 Bf4',
    description: 'One easy setup against almost everything.',
    tags: ['Positional', 'Easy'],
  },
  {
    id: 'slav', name: 'Slav Defense', side: 'black', popularityRank: 9, moves: 'd4 d5 c4 c6',
    description: "Meet the Queen's Gambit with ...c6 and keep the light-squared bishop free.",
    tags: ['Positional', 'Defensive'],
  },
  {
    id: 'english', name: 'English Opening', side: 'white', popularityRank: 10, moves: 'c4',
    description: 'A flexible flank opening that controls d5.',
    tags: ['Positional', 'Bookworm'],
  },
  {
    id: 'scandinavian', name: 'Scandinavian Defense', side: 'black', popularityRank: 11, moves: 'e4 d5',
    description: 'Challenge e4 from move one with a simple plan.',
    tags: ['Easy', 'Aggressive'],
  },
  {
    id: 'nimzo-indian', name: 'Nimzo-Indian Defense', side: 'black', popularityRank: 12, moves: 'd4 Nf6 c4 e6 Nc3 Bb4',
    description: 'Pin the c3 knight and fight for e4. A world-championship favorite.',
    tags: ['Positional', 'Bookworm'],
  },
  {
    id: 'scotch', name: 'Scotch Game', side: 'white', popularityRank: 13, moves: 'e4 e5 Nf3 Nc6 d4',
    description: 'Open the center immediately and play with free pieces.',
    tags: ['Tactical', 'Easy'],
  },
  {
    id: 'vienna', name: 'Vienna Game', side: 'white', popularityRank: 14, moves: 'e4 e5 Nc3',
    description: 'A flexible start that can turn into a sharp f4 gambit.',
    tags: ['Tactical', 'Aggressive'],
  },
  {
    id: 'pirc', name: 'Pirc Defense', side: 'black', popularityRank: 15, moves: 'e4 d6 d4 Nf6 Nc3 g6',
    description: 'A hypermodern setup that counterattacks a big center.',
    tags: ['Positional', 'Bookworm'],
  },
  {
    id: 'dutch', name: 'Dutch Defense', side: 'black', popularityRank: 16, moves: 'd4 f5',
    description: 'Grab e4 with the f-pawn and play for an imbalanced game.',
    tags: ['Aggressive', 'Bookworm'],
  },
  {
    id: 'kings-gambit', name: "King's Gambit", side: 'white', popularityRank: 17, moves: 'e4 e5 f4',
    description: 'The romantic gambit: sacrifice a pawn for a ferocious attack.',
    tags: ['Tactical', 'Aggressive'],
  },
  {
    id: 'petrov', name: 'Petrov Defense', side: 'black', popularityRank: 18, moves: 'e4 e5 Nf3 Nf6',
    description: 'Counterattack e4 at once. Extremely solid.',
    tags: ['Defensive', 'Bookworm'],
  },
];

export function getCourse(id: string): Course | undefined {
  return COURSES.find((c) => c.id === id);
}
