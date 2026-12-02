# Opening Trainer

Learn chess openings by playing them on a chess.com-style board. You play your own side's moves, and the opponent answers with real theory. Every move comes with an explanation, and at each branch you can see how often each reply is played.

## Run

```bash
npm install
npm run dev     # http://localhost:5173
npm test        # checks that every course line is legal chess
```

## How it works

- **Learn** mode shows an arrow and an explanation for each of your moves.
- **Practice** mode makes you play from memory. Finish a line with no mistakes and no hints and it's marked *learned*.
- After an opponent move, the coach lists the other common replies with their popularity. Click one to practice against it.
- Progress is saved in your browser (localStorage).

## Adding an opening

1. Write a move tree in `openings/white/<name>.ts` or `openings/black/<name>.ts` (see `queens-gambit.ts`). Your own moves never branch. Opponent branches get a `pop` (approximate %).
2. Attach it as `tree` on the course entry in `src/openings/courses.ts`.
3. Run `npm test`. It replays every line with chess.js and fails on illegal moves or non-canonical SAN.

Piece artwork: "cburnett" set by Colin M.L. Burnett, CC BY-SA 3.0.
