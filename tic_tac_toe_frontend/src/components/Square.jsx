import React from 'react';

// PUBLIC_INTERFACE
function Square({ value, index, onClick, isWinningSquare, isDisabled, ariaLabel }) {
  /**
   * Square component representing a single Tic Tac Toe cell.
   *
   * Props:
   * - value: 'X', 'O', or null
   * - index: cell index (0-8)
   * - onClick: function() => void
   * - isWinningSquare: boolean flag used to highlight winning line
   * - isDisabled: boolean flag to prevent interaction
   * - ariaLabel: string used for accessible labelling
   */
  const handleKeyDown = (event) => {
    if (isDisabled) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onClick();
    }
  };

  const classes = [
    'square',
    value ? `square--${value.toLowerCase()}` : '',
    isWinningSquare ? 'square--winner' : '',
    isDisabled ? 'square--disabled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classes}
      onClick={isDisabled ? undefined : onClick}
      onKeyDown={handleKeyDown}
      aria-label={ariaLabel}
      aria-disabled={isDisabled}
      role="gridcell"
      tabIndex={0}
      data-index={index}
    >
      <span className="square-value" aria-hidden="true">
        {value}
      </span>
    </button>
  );
}

export default Square;
