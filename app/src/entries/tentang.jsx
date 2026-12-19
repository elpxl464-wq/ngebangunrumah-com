import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/global.css';
import TentangPage from '../pages/TentangPage';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <TentangPage />
  </React.StrictMode>
);
