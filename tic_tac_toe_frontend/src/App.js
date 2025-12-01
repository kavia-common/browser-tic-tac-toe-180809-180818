import React from 'react';
import './index.css';
import './App.css';
import Game from './components/Game';

// PUBLIC_INTERFACE
function App() {
  /**
   * Root application component.
   *
   * Renders the Tic Tac Toe game inside the themed app shell.
   */
  return (
    <div className="app-root">
      <main className="app-main" aria-label="Tic Tac Toe game area">
        <Game />
      </main>
    </div>
  );
}

export default App;
