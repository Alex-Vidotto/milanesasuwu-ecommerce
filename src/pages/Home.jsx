import { Container, Typography, Box, Button, CircularProgress, Alert } from '@mui/material';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import CardProduct from '../components/CardProduct';

const Home = () => {
    const { products, loading, error } = useProducts();

    const productosDestacados = [...products]
        .sort(() => 0.5 - Math.random())
        .slice(0, 8);

    return (
        <Box>
            <Box
                sx={{
                    position: 'relative',
                    overflow: 'hidden',
                    py: 14,
                    textAlign: 'center',
                    mb: 8,
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.08) 0%, rgba(10,10,15,0) 70%)',
                        zIndex: 0,
                    },
                }}
            >
                <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
                    <Typography
                        variant="h2"
                        component="h1"
                        gutterBottom
                        sx={{ color: '#E8E8E8', fontWeight: 800 }}
                    >
                        Bienvenido a{' '}
                        <Box component="span" sx={{ color: 'primary.main' }}>
                            MilanesasUwU Store
                        </Box>
                    </Typography>
                    <Typography variant="h5" sx={{ color: 'text.secondary', mb: 4 }}>
                        Encuentra las mejores estafas de japon.
                    </Typography>
                    <Button
                        variant="contained"
                        color="primary"
                        size="large"
                        component={Link}
                        to="/productos"
                        sx={{
                            px: 6,
                            py: 1.8,
                            fontSize: '1rem',
                            boxShadow: '0 0 30px rgba(201,168,76,0.3)',
                        }}
                    >
                        Ver Productos
                    </Button>
                </Container>
            </Box>

            <Container maxWidth="lg" sx={{ mb: 8 }}>
                <Box sx={{ width: 60, height: 3, bgcolor: '#C9A84C', borderRadius: 2, mb: 2 }} />
                <Typography
                    variant="h4"
                    gutterBottom
                    sx={{ fontWeight: 'bold', mb: 4, color: '#E8E8E8' }}
                >
                    Estafas Destacadas
                </Typography>
                {loading && (
                    <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}><CircularProgress /></Box>
                )}
                {error && <Alert severity="error">{error}</Alert>}

                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            sm: 'repeat(2, 1fr)',
                            md: 'repeat(3, 1fr)',
                        },
                        gap: 3
                    }}
                >
                    {productosDestacados.map((producto) => (
                        <CardProduct key={producto.id} producto={producto} />
                    ))}
                </Box>
            </Container>
        </Box>
    );
};

export default Home;