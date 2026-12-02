## Stage 1: Board + Queen's Gambit course
**Goal**: chess.com-style board, course list, and a step-by-step Queen's Gambit trainer
**Success Criteria**: Learn/Practice a line end to end; branch switching; progress saved
**Tests**: `src/openings/courses.test.ts` (all lines legal, canonical SAN, tree shape)
**Status**: Complete

## Stage 2: More openings
**Goal**: Fill in the "coming soon" courses, starting with the most popular (Sicilian, French, Ruy Lopez…)
**Success Criteria**: Each course has a validated tree; Black-side courses work with the opponent moving first
**Tests**: Same validation test, which runs automatically for every course with a `tree`
**Status**: Not Started
