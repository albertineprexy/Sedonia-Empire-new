import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter as Router } from 'react-router-dom';
import AppRoutes from './App';
import { CMSProvider } from './store';

const container = document.getElementById('root');
if (!container) throw new Error('Root element not found');

const root = createRoot(container);
root.render(
  <React.StrictMode>
    <CMSProvider>
      <Router>
        <AppRoutes />
      </Router>
    </CMSProvider>
  </React.StrictMode>
);