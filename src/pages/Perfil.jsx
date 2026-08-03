import { Container, Typography, Box, Alert, Paper } from '@mui/material';
import { useUser } from '../contexts/UserContext';
import { useCart } from '../contexts/CartContext';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Perfil = () => {
    const { usuario } = useUser();
    const { carrito } = useCart();
    const navigate = useNavigate();


    useEffect(() => {
        if (!usuario) {
            navigate('/login');
        }
    }, [usuario, navigate]);

    if (!usuario) {
        return null;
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
