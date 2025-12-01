import React, { useEffect, useState } from 'react';
import Board from './Board';
import { calculateWinner } from '../utils/calculateWinner';

// Key used for persisting game state in localStorage
const STORAGE_KEY = 'tic_tac_toe_game_state_v1';

// PUBLIC_INTERFACE
function Game() {
  /**
   * Game component that manages overall Tic Tac Toe state and layout.
   *
   * Handles:
   * - Current board state and player turn
   * - Win/draw detection
   * - Resetting the game
   * - Optional persistence of state to localStorage
   */
  const [squares, setSquares] = useState(() => {
    // Attempt to hydrate from localStorage on first render
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed.squares) && parsed.squares.length === 9) {
          return parsed.squares;
        }
      }
    } catch (e) {
      // If anything goes wrong, fall back to empty state
    }
    return Array(9).fill(null);
  });

  const [xIsNext, setXIsNext] = useState(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (typeof parsed.xIsNext === 'boolean') {
          return parsed.xIsNext;
        }
      }
    } catch (e) {
      // Ignore
    }
    return true;
  });

  const winnerInfo = calculateWinner(squares);
  const isDraw = !winnerInfo && squares.every((sq) => sq !== null);
  const currentPlayer = xIsNext ? 'X' : 'O';

  // Persist state whenever it changes
  useEffect(() => {
    try {
      const payload = JSON.stringify({
        squares,
        xIsNext,
      });
      window.localStorage.setItem(STORAGE_KEY, payload);
    } catch (e) {
      // Ignore persistence errors in case localStorage is unavailable
    }
  }, [squares, xIsNext]);

  // PUBLIC_INTERFACE
  const handleSquareClick = (index) => {
    /**
     * Handles a move request on the given square index.
     *
     * Prevents overwriting filled cells and stops moves after game over.
     */
    if (winnerInfo || isDraw || squares[index]) {
      return;
    }

    const nextSquares = squares.slice();
    nextSquares[index] = xIsNext ? 'X' : 'O';
    setSquares(nextSquares);
    setXIsNext((prev) => !prev);
  };

  // PUBLIC_INTERFACE
  const handleReset = () => {
    /**
     * Resets the game to an initial empty state.
     */
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      // Ignore
    }
  };

  let statusText;
  let statusType = 'info';

  if (winnerInfo) {
    statusText = `Winner: ${winnerInfo.winner}`;
    statusType = 'success';
  } else if (isDraw) {
    statusText = "It's a draw!";
    statusType = 'neutral';
  } else {
    statusText = `Next player: ${currentPlayer}`;
  }

  return (
    <div className="game-container" aria-label="Tic Tac Toe game">
      <header className="game-header">
        <h1 className="game-title">Tic Tac Toe</h1>
        <p className="game-subtitle">Classic 3x3 board – two players, local play.</p>
      </header>

      <section
        className={`status-banner status-banner--${statusType}`}
        role="status"
        aria-live="polite"
      >
        <span className="status-text">{statusText}</span>
      </section>

      <Board
        squares={squares}
        currentPlayer={currentPlayer}
        winnerInfo={winnerInfo}
        isDraw={isDraw}
        onSquareClick={handleSquareClick}
      />

      <section className="game-actions">
        <button
          type="button"
          className="btn-primary"
          onClick={handleReset}
          aria-label="Reset game and start a new round"
        >
          New Game
        </button>
      </section>

      <footer className="game-footer" aria-label="Game tips">
        <p className="game-tip">
          Tip: Use your keyboard to move focus between cells and press Enter or Space to make a move.
        </p>
      </footer>
    </div>
  );
}

export default Game;
