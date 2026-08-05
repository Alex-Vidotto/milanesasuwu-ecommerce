import { Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout';
import ProtectedRoute from '../components/ProtectedRoute';

import Home from '../pages/Home';
import Productos from '../pages/Productos';
import DetalleProductos from '../pages/DetalleProductos';
import Login from '../pages/Login';
import Registro from '../pages/Registro';
import Carrito from '../pages/Carrito';
import Perfil from '../pages/Perfil';
import Contacto from '../pages/Contacto';
import NotFound from '../pages/NotFound';

//aca metemos todas la rutas que queremos mostrar en la app, si hay una nueva pagina como balance tendria un path="/balance" y un elemento={<Balance />} y asi sucesivamente, si no encuentra la ruta va a mostrar el notfound

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="productos" element={<Productos />} />
        <Route path="producto/:id" element={<DetalleProductos />} />
        <Route path="login" element={<Login />} />
        <Route path="registro" element={<Registro />} />
        <Route path="carrito" element={<Carrito />} />
        <Route element={<ProtectedRoute />}>
          <Route path="perfil" element={<Perfil />} />
        </Route>
        <Route path="contacto" element={<Contacto />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;