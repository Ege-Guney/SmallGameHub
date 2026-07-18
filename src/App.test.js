import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the game hub heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /games hub/i })).toBeInTheDocument();
});
