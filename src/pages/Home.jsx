import { Container, Typography, Box, Button, CircularProgress, Alert } from '@mui/material';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import CardProduct from '../components/CardProduct';
import LoadingState from '../components/LoadingState';
import ProductGrid from '../components/ProductGrid';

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
                {loading && <LoadingState message="Cargando productos..." />}
                {error && <Alert severity="error">{error}</Alert>}

                <ProductGrid products={productosDestacados} />
            </Container>
        </Box>
    );
};

export default Home;