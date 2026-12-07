import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App.jsx';
import AccentThemeProvider from './components/common/accent-theme-provider.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AccentThemeProvider>
      <App />
    </AccentThemeProvider>
  </React.StrictMode>,
);
