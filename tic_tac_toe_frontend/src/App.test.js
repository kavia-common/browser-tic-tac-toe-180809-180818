import { render, screen } from '@testing-library/react';
import App from './App';

test('renders tic tac toe title', () => {
  render(<App />);
  const heading = screen.getByRole('heading', { name: /tic tac toe/i });
  expect(heading).toBeInTheDocument();
});

test('renders a 3x3 board of buttons', () => {
  render(<App />);
  const buttons = screen.getAllByRole('button');
  // At least 9 buttons (9 squares + reset)
  expect(buttons.length).toBeGreaterThanOrEqual(9);
});
