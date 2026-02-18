import { render, screen } from '@testing-library/react';
import Backups from '../Backups';

test('renders Backups page with main heading', () => {
  render(<Backups />);
  const headingElement = screen.getByRole('heading', { name: /Backups/i });
  expect(headingElement).toBeInTheDocument();
});
