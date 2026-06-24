import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { CartProvider } from './contexts/CartContext';
import { UserProvider } from './contexts/UserContext';
import { CssBaseline } from '@mui/material';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <UserProvider>
        <CartProvider>
          <CssBaseline />
          <AppRoutes />
        </CartProvider>
      </UserProvider>
    </BrowserRouter>
  </React.StrictMode>
);