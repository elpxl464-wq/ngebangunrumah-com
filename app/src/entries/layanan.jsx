import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/global.css';
import LayananPage from '../pages/LayananPage';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LayananPage />
  </React.StrictMode>
);
