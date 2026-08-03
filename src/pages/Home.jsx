import { Container, Typography, Box, Button, CircularProgress, Alert } from '@mui/material';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import CardProduct from '../components/CardProduct';

//pagina principal, lo destacable es el link a productos y los productos destacados, que son 8 productos random de la api, si no hay productos va a mostrar un error, si esta cargando va a mostrar un spinner

const Home = () => {
    const { products, loading, error } = useProducts();

    const productosDestacados = [...products]
        .sort(() => 0.5 - Math.random())
        .slice(0, 8);

    return (
        <Box>
            <Box sx={{ bgcolor: '#e3f2fd', py: 8, textAlign: 'center', mb: 6 }}>
                <Container maxWidth="md">
                    <Typography variant="h2" component="h1" fontWeight="bold" gutterBottom color="primary">
                        Bienvenido a MilanesasUwU Store
                    </Typography>
                    <Typography variant="h5" color="text.secondary">
                        Encuentra las mejores productos de japon.
                    </Typography>
                    <Button variant="contained" color="primary" size="large" component={Link} to="/productos">
                        Ver Productos
                    </Button>
                </Container>
            </Box>

            <Container maxWidth="lg">
                <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ mb: 4 }}>
                    Productos Destacados
                </Typography>
                {loading && (
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', my: 4 }}>
                        <CircularProgress />
                        <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>Cargando productos...</Typography>
                    </Box>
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