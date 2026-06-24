import { useParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Button, Box, CircularProgress, Alert } from '@mui/material';
import { useCart } from '../contexts/CartContext';
import { useProductDetail } from '../hooks/useProductDetail';

const DetalleProductos = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { agregarProducto } = useCart();

    const { producto, loading, error, imagenValida } = useProductDetail(id);

    if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>;
    if (error || !producto) return <Container sx={{ mt: 4 }}><Alert severity="error">Producto no encontrado</Alert></Container>;

    return (
        <Container maxWidth="lg">
            <Button
                variant="outlined"
                color="primary"
                onClick={() => navigate(-1)}
                sx={{ mb: 4, borderColor: 'rgba(201,168,76,0.4)' }}
            >
                Volver
            </Button>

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
                        style={{
                            width: '100%',
                            borderRadius: 16,
                            maxHeight: 450,
                            objectFit: 'cover',
                            border: '2px solid rgba(201,168,76,0.25)',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                        }}
                    />
                </Box>

                <Box sx={{ flex: 1 }}>
                    <Typography
                        variant="h3"
                        gutterBottom
                        sx={{ fontWeight: 'bold', color: '#E8E8E8' }}
                    >
                        {producto.title}
                    </Typography>

                    <Typography
                        variant="h4"
                        sx={{ my: 2, color: '#C9A84C', fontWeight: 800 }}
                    >
                        ${producto.price}
                    </Typography>

                    <Typography
                        variant="subtitle1"
                        sx={{
                            mb: 2,
                            color: 'text.secondary',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            fontSize: '0.85rem',
                        }}
                    >
                        Categoría: {producto.category?.name || 'Varios'}
                    </Typography>

                    <Typography
                        variant="body1"
                        sx={{ lineHeight: 1.9, mb: 4, color: 'text.secondary' }}
                    >
                        {producto.description}
                    </Typography>

                    <Box>
                        <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            onClick={() => agregarProducto(producto)}
                            sx={{ px: 5, py: 1.5, fontWeight: 700 }}
                        >
                            Agregar al Carrito
                        </Button>
                    </Box>
                </Box>
            </Box>
        </Container>
    );
};

export default DetalleProductos;