import { Container, Typography, Box, Alert, Paper } from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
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
            <Paper
                elevation={3}
                sx={{
                    p: 5,
                    mt: 6,
                    textAlign: 'center',
                    borderRadius: 4,
                }}
            >
                <AccountCircleIcon
                    sx={{
                        fontSize: 80,
                        color: '#C9A84C',
                        opacity: 0.8,
                        mb: 2,
                    }}
                />
                <Typography
                    variant="h4"
                    fontWeight="bold"
                    sx={{ mb: 1, color: '#E8E8E8' }}
                >
                    Mi Perfil
                </Typography>
                <Box sx={{ width: 40, height: 2, bgcolor: '#C9A84C', mx: 'auto', mb: 3, borderRadius: 1 }} />
                <Box sx={{ textAlign: 'left', display: 'inline-block' }}>
                    <Typography variant="h6" sx={{ mb: 1 }}>
                        <strong style={{ color: '#C9A84C' }}>Nombre:</strong> {usuario.nombre}
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 1 }}>
                        <strong style={{ color: '#C9A84C' }}>Email:</strong> {usuario.email}
                    </Typography>
                    <Typography variant="h6" sx={{ color: '#C9A84C' }}>
                        <strong>Productos en carrito:</strong> {carrito.reduce((acc, item) => acc + item.cantidad, 0)}
                    </Typography>
                </Box>
            </Paper>
        </Container>
    );
};

export default Perfil;
