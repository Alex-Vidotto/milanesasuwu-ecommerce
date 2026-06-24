import { Container, Typography, Box, Button, Grid, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';

const Carrito = () => {
    const { carrito, eliminarProducto, vaciarCarrito, total } = useCart();
    const navigate = useNavigate();

    if (carrito.length === 0) {
        return (
            <Container maxWidth="md" sx={{ textAlign: 'center', py: 10 }}>
                <ShoppingCartIcon
                    sx={{
                        fontSize: 80,
                        color: '#C9A84C',
                        opacity: 0.3,
                        mb: 3,
                    }}
                />
                <Typography
                    variant="h5"
                    sx={{
                        color: 'text.secondary',
                        mb: 4,
                        fontWeight: 500,
                    }}
                >
                    Tu carrito esta sin nada
                </Typography>
                <Button variant="contained" color="primary" onClick={() => navigate('/productos')}>
                    Ver Productos
                </Button>
            </Container>
        );
    }

    return (
        <Container maxWidth="md">
            <Typography
                variant="h4"
                fontWeight="bold"
                sx={{
                    mb: 4,
                    borderLeft: '4px solid #C9A84C',
                    pl: 2,
                    color: '#E8E8E8',
                }}
            >
                Mi Carrito
            </Typography>
            <Grid container spacing={3}>
                <Grid item xs={12}>
                    {carrito.map((item) => (
                        <Box
                            key={item.id}
                            sx={{
                                p: 2,
                                borderRadius: 3,
                                background: 'rgba(255,255,255,0.03)',
                                border: '1px solid rgba(201,168,76,0.1)',
                                mb: 2,
                                transition: 'border-color 0.2s ease, background 0.2s ease',
                                '&:hover': {
                                    borderColor: 'rgba(201,168,76,0.3)',
                                    background: 'rgba(255,255,255,0.05)',
                                },
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <img
                                        src={item.images && item.images[0]}
                                        alt={item.title}
                                        style={{
                                            width: 60,
                                            height: 60,
                                            objectFit: 'cover',
                                            borderRadius: 8,
                                            border: '1px solid rgba(201,168,76,0.2)',
                                        }}
                                    />
                                    <Box>
                                        <Typography variant="subtitle1" fontWeight="bold" sx={{ color: '#E8E8E8' }}>
                                            {item.title}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Cantidad: {item.cantidad} | Precio unitario: ${item.price}
                                        </Typography>
                                    </Box>
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                    <Typography
                                        variant="subtitle1"
                                        sx={{ fontWeight: 700, color: '#C9A84C' }}
                                    >
                                        ${item.price * item.cantidad}
                                    </Typography>
                                    <IconButton
                                        color="error"
                                        onClick={() => eliminarProducto(item.id)}
                                        sx={{ opacity: 0.7, '&:hover': { opacity: 1 } }}
                                    >
                                        <DeleteIcon />
                                    </IconButton>
                                </Box>
                            </Box>
                        </Box>
                    ))}
                </Grid>
            </Grid>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 4 }}>
                <Button
                    variant="outlined"
                    color="error"
                    onClick={vaciarCarrito}
                    sx={{ borderColor: 'rgba(244,67,54,0.5)', '&:hover': { borderColor: 'rgba(244,67,54,0.8)' } }}
                >
                    Vaciar Carrito
                </Button>
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#C9A84C' }}>
                    Total: ${total}
                </Typography>
            </Box>
        </Container>
    );
};

export default Carrito;
