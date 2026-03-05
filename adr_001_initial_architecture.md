# ADR 001: Initial Architecture

## Persona: Architecture Auditor

### Status
Accepted

### Context
We need to build a Tic Tac Toe web app in React that tracks the history of moves, determines wins/draws, and has a premium aesthetic.

### Decision
- **Pattern Chosen**: We choose a unidirectional data flow pattern (React's state lifting) where the `Game` component acts as the single source of truth for the game history, passing state down to `Board` and `Square`.
- **Dependencies Selected**:
  - `react` (v18+)
  - `vite` (v6+)
  - **Trade-offs**: Instead of using Redux or context for state management, we opted for local component state (`useState`) because the application scope is small and localized to a few components. This keeps the bundle size down.
  - **Styling**: Vanilla CSS for styling. We chose this over Tailwind to retain direct control over complex UI aesthetics as requested by design requirements without requiring a build step for CSS utility classes.

### Consequences
- Small bundle size.
- Maintainable and straightforward codebase for beginners (Education Coordinator constraint).
- Readily extensible if we decide to add more features later.
