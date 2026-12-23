import React from 'react';
import { createRoot } from 'react-dom/client';
import './carbon.scss';
import '../tokens/colors.css';
import '../tokens/typography.css';
import '../tokens/spacing-layout.css';
import '../tokens/shape-elevation-motion.css';
import '../tokens/carbon-bridge.css';
import './pads-theme.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
