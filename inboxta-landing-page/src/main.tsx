import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import LoginPage from './LoginPage';
import './index.css';

const isLoginPage = window.location.pathname.replace(/\/+$/, '') === '/login';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {isLoginPage ? <LoginPage /> : <App />}
  </React.StrictMode>
);
