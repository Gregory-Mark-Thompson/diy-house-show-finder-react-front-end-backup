import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter } from 'react-router';
import { UserProvider } from './contexts/UserContext.jsx';
import App from './App.jsx';
import './index.css';

ReactDOM.render(
  <React.StrictMode>
    <BrowserRouter>
      <UserProvider>
        <App />
      </UserProvider>
    </BrowserRouter>
  </React.StrictMode>,
  document.getElementById('root')
);
