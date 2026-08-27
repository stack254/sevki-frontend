import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import Husqvarna272Landing from './components/Husqvarna272Landing.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <Husqvarna272Landing
        canonicalPath="/"
        shopBaseUrl="https://sevco.retailhubpro.com"
      />
    </ErrorBoundary>
  </StrictMode>,
);
