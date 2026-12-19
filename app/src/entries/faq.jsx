import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/global.css';
import FaqPage from '../pages/FaqPage';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <FaqPage />
  </React.StrictMode>
);
