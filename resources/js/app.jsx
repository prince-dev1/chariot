import './bootstrap';
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './components/App';

function mountReact() {
  const el = document.getElementById('react-root');
  if (!el) return; // no mount point on this page
  const root = createRoot(el);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountReact);
} else {
  mountReact();
}

export default mountReact;
