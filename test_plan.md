# QA Test Plan

## Persona: QA Architect

### Unit Test Patterns
For unit tests, use standard isolation patterns mocking out children if necessary.
- `calculateWinner(squares)`: Provide various arrays of length 9 and verify it returns correct '{winner, winningLine}'.
- **Square Component**: Render with `value="X"` and assert the text. Use user-event to click and mock the `onClick` handler to verify it is called.

### Integration Test Scenarios
- **Board Component**: Render Board with `xIsNext=true` and an empty array. Click a square. Assert `onPlay` is called with an array containing the new move.
- **Game Component**: Render Game. Click square 0, then 1, then 3. Assert the state of the squares matches expected "X, O, X". Verify history list length matches moves played.

### E2E Test Flows with User Stories
- **User Story**: As a user, I want to play a complete game until a win, and then jump back in time to try a different move.
  - **Steps**:
    1. Visit application root.
    2. Click top-left block (0). "X" appears.
    3. Click top-middle block (1). "O" appears.
    4. Click center block (4). "X" appears.
    5. Click top-right block (2). "O" appears.
    6. Click bottom-right block (8). "X" appears.
    7. Verify "Winner: X" displayed.
    8. Verify winning squares have CSS class `.winning`.
    9. Click "Go to move #3" on the history panel.
    10. Verify board reflects state exactly at move 3 ("X" at 0, "O" at 1, "X" at 4).

### CI/CD Pipeline Configuration (Proposed)
```yaml
name: React Vite CI
on: [push, pull_request]
jobs:
  build_and_test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - uses: actions/setup-node@v3
      with: { node-version: 18 }
    - run: npm install
    - run: npm run lint
    - run: npm run build
```
