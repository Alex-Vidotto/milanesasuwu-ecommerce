import { Container, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <Container maxWidth="sm" sx={{ textAlign: 'center', py: 12 }}>
            <Typography variant="h1" fontWeight="bold" color="primary" gutterBottom>404</Typography>
            <Typography variant="h5" sx={{ mb: 4 }}>Página no encontrada, le estamos robando sus datos, espere por favor</Typography>
            <Button variant="contained" color="primary" component={Link} to="/">Volver al Inicio</Button>
        </Container>
    );
};

export default NotFound;