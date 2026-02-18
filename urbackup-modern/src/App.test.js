import { render, screen } from '@testing-library/react';
import App from './App';

test('renders UrBackup Modern header', () => {
  render(<App />);
  const headingElement = screen.getByRole('heading', { name: 'UrBackup Modern', level: 1 });
  expect(headingElement).toBeInTheDocument();
});
