import React from 'react';
import Square from './Square';

/**
 * Maps a flat index to (row, col) for accessibility labelling.
 * Row and column indices are 1-based for human-friendly output.
 */
function getRowCol(index) {
  const row = Math.floor(index / 3) + 1;
  const col = (index % 3) + 1;
  return { row, col };
}

// PUBLIC_INTERFACE
function Board({ squares, currentPlayer, winnerInfo, isDraw, onSquareClick }) {
  /**
   * Board component that renders the 3x3 grid of squares.
   *
   * Props:
   * - squares: array of 9 values ('X', 'O', or null)
   * - currentPlayer: 'X' or 'O'
   * - winnerInfo: { winner: 'X'|'O', line: number[] } or null
   * - isDraw: boolean indicating whether the game ended in a draw
   * - onSquareClick: function(index) => void
   */
  const winningLine = winnerInfo ? winnerInfo.line : [];

  return (
    <section
      className="board-wrapper"
      aria-label="Tic Tac Toe board"
    >
      <div
        className="board-grid"
        role="grid"
        aria-label="3 by 3 Tic Tac Toe board"
      >
        {squares.map((value, index) => {
          const { row, col } = getRowCol(index);
          const isWinningSquare = winningLine.includes(index);

          let ariaLabel = `Row ${row}, column ${col}`;
          if (value) {
            ariaLabel += `, ${value}`;
          } else {
            ariaLabel += ', empty';
          }

          if (!winnerInfo && !isDraw) {
            ariaLabel += `. ${value ? '' : `Current player: ${currentPlayer}.`} Press Enter or Space to place ${currentPlayer}.`;
          } else if (winnerInfo) {
            ariaLabel += `. Game over. Winner: ${winnerInfo.winner}.`;
          } else if (isDraw) {
            ariaLabel += '. Game over. It is a draw.';
          }

          return (
            <Square
              // eslint-disable-next-line react/no-array-index-key
              key={index}
              value={value}
              index={index}
              onClick={() => onSquareClick(index)}
              isWinningSquare={isWinningSquare}
              isDisabled={Boolean(winnerInfo || isDraw || value)}
              ariaLabel={ariaLabel}
            />
          );
        })}
      </div>
    </section>
  );
}

export default Board;
