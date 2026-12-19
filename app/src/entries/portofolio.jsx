import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/global.css';
import PortofolioPage from '../pages/PortofolioPage';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PortofolioPage />
  </React.StrictMode>
);
