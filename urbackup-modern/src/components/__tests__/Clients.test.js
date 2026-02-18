import { render, screen } from '@testing-library/react';
import Clients from '../Clients';

test('renders Clients page with main heading', () => {
  render(<Clients />);
  const headingElement = screen.getByRole('heading', { name: /Clients/i });
  expect(headingElement).toBeInTheDocument();
});
