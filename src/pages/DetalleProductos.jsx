import { useParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Button, Box, CircularProgress, Alert, Snackbar } from '@mui/material';
import { useCart } from '../contexts/CartContext';
import { useProductDetail } from '../hooks/useProductDetail';
import { useState } from 'react';

const DetalleProductos = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { agregarProducto } = useCart();
    const [productoAgregado, setProductoAgregado] = useState(false);

    const { producto, loading, error, imagenValida } = useProductDetail(id);

    const handleAgregarProducto = () => {
        agregarProducto(producto);
        setProductoAgregado(true)
    }

    if (loading) return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 8 }}>
            <CircularProgress />
            <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>Cargando producto...</Typography>
        </Box>
    );
    if (error || !producto) return <Container sx={{ mt: 4 }}><Alert severity="error">Producto no encontrado</Alert></Container>;

    return (
        <Container maxWidth="lg">
            <Button variant="outlined" onClick={() => navigate(-1)} sx={{ mb: 4 }}>Volver</Button>

            <Box
                sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    gap: 6
                }}
            >
                <Box sx={{ flex: 1 }}>
                    <img
                        src={imagenValida}
                        alt={producto.title}
                        style={{ width: '100%', borderRadius: 8, maxHeight: 450, objectFit: 'cover' }}
                    />
                </Box>

                <Box sx={{ flex: 1 }}>
                    <Typography variant="h3" fontWeight="bold" gutterBottom>{producto.title}</Typography>

                    <Typography variant="h4" color="primary" fontWeight="bold" sx={{ my: 2 }}>
                        ${producto.price}
                    </Typography>

                    <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
                        Categoría: {producto.category?.name || 'Varios'}
                    </Typography>

                    <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, mb: 4 }}>
                        {producto.description}
                    </Typography>

                    <Box>
                        <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            onClick={handleAgregarProducto}
                        >
                            Agregar al Carrito
                        </Button>
                    </Box>
                </Box>
            </Box>
            <Snackbar
                open={productoAgregado}
                autoHideDuration={3000}
                onClose={() => setProductoAgregado(false)}
                message="Producto agregado al carrito"
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            />
        </Container>
    );
};

export default DetalleProductos;