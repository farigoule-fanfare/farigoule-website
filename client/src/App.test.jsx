import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import App from './App';

// Le faux navigateur des tests ne sait pas faire défiler la page
window.scrollTo = vi.fn();

test("affiche la page d'accueil", async () => {
  render(<App />);
  // Attend la fin du chargement
  const contenu = await screen.findByRole('main', {}, { timeout: 5000 });
  expect(contenu).toBeInTheDocument();
});