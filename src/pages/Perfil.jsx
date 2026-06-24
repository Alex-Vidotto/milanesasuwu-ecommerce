import { Container, Typography, Box, Alert, Paper } from '@mui/material';
import { useUser } from '../contexts/UserContext';
import { useCart } from '../contexts/CartContext';

const Perfil = () => {
    const { usuario } = useUser();
    const { carrito } = useCart();

    if (!usuario) {
        return (
            <Container maxWidth="sm" sx={{ mt: 4 }}>
                <Alert severity="warning">Debes iniciar sesión para visualizar tu perfil.</Alert>
            </Container>
        );
    }

    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ p: 4, mt: 4, textAlign: 'center' }}>
                <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>Mi Perfil</Typography>
                <Box sx={{ textAlign: 'left', display: 'inline-block' }}>
                    <Typography variant="h6" sx={{ mb: 1 }}><strong>Nombre:</strong> {usuario.nombre}</Typography>
                    <Typography variant="h6" sx={{ mb: 1 }}><strong>Email:</strong> {usuario.email}</Typography>
                    <Typography variant="h6" color="primary">
                        <strong>Productos en carrito:</strong> {carrito.reduce((acc, item) => acc + item.cantidad, 0)}
                    </Typography>
                </Box>
            </Paper>
        </Container>
    );
};

export default Perfil;
