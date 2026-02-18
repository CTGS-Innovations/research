import { render, screen } from '@testing-library/react';
import Activity from '../Activity';

test('renders Activity & Logs page', () => {
  render(<Activity />);
  const linkElement = screen.getByText(/Activity & Logs/i);
  expect(linkElement).toBeInTheDocument();
});
