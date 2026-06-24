import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { CartProvider } from './contexts/CartContext';
import { UserProvider } from './contexts/UserContext';
import { CssBaseline } from '@mui/material';
import './index.css';

// BrowserRouter es para que funcione la navegacion del header
// UserProvider y cartProvider son para que funcione el carrito y el login en toda la app

ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <UserProvider>
        <CartProvider>
          <CssBaseline />
          <AppRoutes />
        </CartProvider>
      </UserProvider>
    </BrowserRouter>
  </StrictMode>
);