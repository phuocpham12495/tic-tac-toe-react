# Component Definition API

## Persona: Technical Writer

This internal React component application handles state via props rather than external endpoints. Below are the internal "API" definitions for our components to help developers integrate or extend features.

### `Square` Component API
Props schema representing an individual cell:
```typescript
interface SquareProps {
  /** The value of the square (X, O, or null) */
  value: string | null;
  /** Function callback triggered on clicking the square */
  onClick: () => void;
  /** Flag denoting if the square is part of the winning line to apply highlight */
  isWinningSquare: boolean;
}
```

### `Board` Component API
Props schema representing the grid:
```typescript
interface BoardProps {
  /** Boolean indicating whose turn it is next */
  xIsNext: boolean;
  /** An array of exactly 9 elements representing the board state */
  squares: Array<string | null>;
  /** Callback fired with the NEXT array of squares when a valid move is made */
  onPlay: (nextSquares: Array<string | null>) => void;
  /** Array of 3 indices that make up the winning line, if any */
  winningLine: Array<number> | null;
}
```

### State Definitions
- `history`: `useState<Array<Array<string | null>>>` - Tracks states for time travel.
- `currentMove`: `useState<number>` - Pointer to current index into the history array.
