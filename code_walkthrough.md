# Code Walkthrough: Tic Tac Toe

## Persona: Senior Developer Mentor

This document walks through key design patterns in the application code.

### 1. State Hoisting (Lifting State Up)
Instead of individual `Square` elements remembering if they are X or O, we lift that state to the top-level `Game` component.
```javascript
// From src/components/Game.jsx
export default function Game() {
  // The Game component keeps the master record of all turns
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  
  // We derive the current state from history, rather than storing it explicitly.
  // This is a powerful pattern: "minimize state, maximize derived values".
  const currentSquares = history[currentMove];
  const { winner, winningLine } = calculateWinner(currentSquares);
  // ...
```

### 2. Immutability in State Updates
When a move is made, we do not mutate the existing array. We slice it.
```javascript
// From src/components/Game.jsx
function handlePlay(nextSquares) {
  // [...history.slice()] creates a new array up to the current branch of time,
  // throwing away "future" history if we jumped back and then made a new move.
  const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
  setHistory(nextHistory);
  setCurrentMove(nextHistory.length - 1);
}
```

### 3. Component Composition & Prop Drilling
The `Game` component passes state to `Board`, which acts as an orchestrator for the `Square` components.
```javascript
// From src/components/Board.jsx
// Board is purely presentational regarding game logic. It just renders what it is told.
export default function Board({ xIsNext, squares, onPlay, winningLine }) {
  // ...
  const renderSquare = (i) => {
    return (
      <Square
        key={i} // Essential for React arrays
        value={squares[i]}
        onClick={() => handleClick(i)} // Closure capturing the index!
        isWinningSquare={winningLine?.includes(i)}
      />
    );
  };
```

This ensures `Square` remains extremely simple: it just receives a value and a click handler.
