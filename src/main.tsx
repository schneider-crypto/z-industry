import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/inter';
import './styles/index.css';
import { App } from './App';
import { initI18n } from './i18n';
import { detectLocale } from './utils/locale';
import { localeFromPathname } from './utils/paths';

// La langue initiale vient de l'URL ; à défaut, du choix mémorisé puis du navigateur.
initI18n(localeFromPathname(window.location.pathname) ?? detectLocale());

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root element #root not found');
}

createRoot(container).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
