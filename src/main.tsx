import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { checkFeatureSupport } from './utils/featureDetection';
import './index.css';
import './styles/animations.css';
import './styles/fonts.css';
import './styles/focusMode.css';

// Feature detection and polyfill loading
checkFeatureSupport();

// Service worker is automatically registered by Vite PWA plugin
// See vite.config.ts for PWA configuration

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

