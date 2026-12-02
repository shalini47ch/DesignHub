import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the DesignHub overview and primary navigation', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /better software starts with better patterns/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /explore the patterns/i })).toHaveAttribute('href', '/patterns');
  expect(screen.getByRole('button', { name: /switch to (light|dark) mode/i })).toBeInTheDocument();
});
