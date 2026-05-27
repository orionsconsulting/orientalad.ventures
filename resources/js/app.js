// resources/js/app.jsx
import React from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  return <h1>Oriental Adventures React Frontend</h1>;
}

createRoot(document.getElementById('app')).render(<App />);

