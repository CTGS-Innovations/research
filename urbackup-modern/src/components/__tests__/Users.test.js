import { render, screen } from '@testing-library/react';
import Users from '../Users';

test('renders Users page', () => {
  render(<Users />);
  const linkElement = screen.getByText(/Users/i);
  expect(linkElement).toBeInTheDocument();
});
