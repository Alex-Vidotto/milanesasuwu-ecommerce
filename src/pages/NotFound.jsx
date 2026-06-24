import { Container, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <Box
            sx={{
                minHeight: '70vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            <Typography
                variant="h1"
                sx={{
                    fontSize: '20rem',
                    fontWeight: 900,
                    color: 'rgba(201,168,76,0.04)',
                    position: 'absolute',
                    userSelect: 'none',
                    pointerEvents: 'none',
                    lineHeight: 1,
                }}
            >
                404
            </Typography>
            <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Typography
                    variant="h3"
                    sx={{
                        color: '#E8E8E8',
                        fontWeight: 700,
                        mb: 2,
                    }}
                >
                    Página no encontrada
                </Typography>
                <Typography
                    variant="body1"
                    sx={{
                        color: 'text.secondary',
                        mb: 3,
                    }}
                >
                    La página que buscas no existe o fue movida.
                </Typography>
                <Button variant="contained" color="primary" component={Link} to="/">
                    Volver al Inicio
                </Button>
            </Box>
        </Box>
    );
};

export default NotFound;