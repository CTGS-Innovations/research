import { render, screen } from '@testing-library/react';
import Reports from '../Reports';

test('renders Reports & Statistics page', () => {
  render(<Reports />);
  const linkElement = screen.getByText(/Reports & Statistics/i);
  expect(linkElement).toBeInTheDocument();
});
