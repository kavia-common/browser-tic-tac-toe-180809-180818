/**
 * PUBLIC_INTERFACE
 * Determines the winner of a Tic Tac Toe game.
 *
 * @param {Array<string|null>} squares - Flat array of 9 board cells.
 * @returns {{ winner: 'X'|'O', line: number[] } | null} - Winner and line indices, or null if no winner.
 */
export function calculateWinner(squares) {
  if (!Array.isArray(squares) || squares.length !== 9) {
    return null;
  }

  const lines = [
    // Rows
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    // Columns
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    // Diagonals
    [0, 4, 8],
    [2, 4, 6],
  ];

  // Iterate all winning line combinations
  for (const [a, b, c] of lines) {
    const va = squares[a];
    if (va && va === squares[b] && va === squares[c]) {
      return {
        winner: va,
        line: [a, b, c],
      };
    }
  }

  return null;
}

/**
 * Smoke tests (simple runtime sanity checks).
 * These are wrapped in a conditional so they do not affect production usage.
 *
 * To enable in development, you can temporarily set:
 *   window.__TIC_TAC_TOE_DEBUG__ = true;
 */
if (typeof window !== 'undefined' && window.__TIC_TAC_TOE_DEBUG__) {
  const assert = (condition, message) => {
    // eslint-disable-next-line no-console
    if (!condition) console.error(`calculateWinner assertion failed: ${message}`);
  };

  const winRow = ['X', 'X', 'X', null, null, null, null, null, null];
  const winCol = ['O', null, null, 'O', null, null, 'O', null, null];
  const winDiag = ['X', null, null, null, 'X', null, null, null, 'X'];
  const noWin = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X'];

  assert(calculateWinner(winRow)?.winner === 'X', 'Row win detection failed');
  assert(calculateWinner(winCol)?.winner === 'O', 'Column win detection failed');
  assert(calculateWinner(winDiag)?.winner === 'X', 'Diagonal win detection failed');
  assert(calculateWinner(noWin) === null, 'False positive winner detected');
}
