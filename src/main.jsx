import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { CartProvider } from './contexts/CartContext';
import { UserProvider } from './contexts/UserContext';
import { CssBaseline } from '@mui/material';


// BrowserRouter es para que funcione la navegacion del header
// UserProvider y cartProvider son para que funcione el carrito y el login en toda la app

ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <UserProvider> {/* Permite que cualquie parte de la app acceda a los datos del usuario sin pasar de un componente a otro */}
        <CartProvider> {/* lo mismo pero para el carrito */}
          <CssBaseline /> {/* permite que se vea igual en cualquier navegador */}
          <AppRoutes />
        </CartProvider>
      </UserProvider>
    </BrowserRouter>
  </StrictMode>
);