import { Container, Typography, Box, Button, Grid, IconButton, Divider } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';

const Carrito = () => {
    const { carrito, eliminarProducto, vaciarCarrito, total } = useCart();
    const navigate = useNavigate();

    if (carrito.length === 0) {
        return (
            <Container maxWidth="md" sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h5" color="text.secondary" sx={{ mb: 4 }}>Tu carrito esta sin nada</Typography>
                <Button variant="contained" color="primary" onClick={() => navigate('/productos')}>Ver Productos</Button>
            </Container>
        );
    }

    return (
        <Container maxWidth="md">
            <Typography variant="h4" fontWeight="bold" sx={{ mb: 4 }}>Mi Carrito</Typography>
            <Grid container spacing={3}>
                <Grid item xs={12}>
                    {carrito.map((item) => (
                        <Box key={item.id}>
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 2 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <img src={item.images && item.images[0]} alt={item.title} style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 4 }} />
                                    <Box>
                                        <Typography variant="subtitle1" fontWeight="bold">{item.title}</Typography>
                                        <Typography variant="body2" color="text.secondary">Cantidad: {item.cantidad} | Precio unitario: ${item.price}</Typography>
                                    </Box>
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                    <Typography variant="subtitle1" fontWeight="bold">${item.price * item.cantidad}</Typography>
                                    <IconButton color="error" onClick={() => eliminarProducto(item.id)}>
                                        <DeleteIcon />
                                    </IconButton>
                                </Box>
                            </Box>
                            <Divider />
                        </Box>
                    ))}
                </Grid>
            </Grid>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 4 }}>
                <Button variant="outlined" color="error" onClick={vaciarCarrito}>Vaciar Carrito</Button>
                <Typography variant="h5" fontWeight="bold">Total: ${total}</Typography>
            </Box>
        </Container>
    );
};

export default Carrito;
