import { useState } from 'react';
import { Container, Box, Typography, CircularProgress, Alert } from '@mui/material';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';
import CardProduct from '../components/CardProduct';
import ProductFilters from '../components/ProductFilters';
import PaginationControls from '../components/PaginationControls';

//pagina de productos, lo destacable es que tiene filtros de busqueda y categoria, ademas de paginacion, si no hay productos va a mostrar un error, si esta cargando va a mostrar un spinner, si no hay productos que mostrar va a mostrar un mensaje de info
//se podria refactorizar para que los filtros y la paginacion sean componentes separados

const Productos = () => {
    const [search, setSearch] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [paginaActual, setPaginaActual] = useState(1);

    const { products, loading, error, LIMIT } = useProducts(paginaActual, search, categoryId);
    const { categories } = useCategories();

    const handleSearchChange = (e) => {
        setSearch(e.target.value);
        setPaginaActual(1);
    };

    const handleCategoryChange = (e) => {
        setCategoryId(e.target.value);
        setPaginaActual(1);
    };

    const disabledPrev = paginaActual === 1;
    const disabledNext = products.length < LIMIT;

    return (
        <Container maxWidth="lg">
            <Typography variant="h4" fontWeight="bold" sx={{ mb: 4 }}>Listado de productos</Typography>

            <ProductFilters
                search={search}
                handleSearchChange={handleSearchChange}
                categoryId={categoryId}
                handleCategoryChange={handleCategoryChange}
                categories={categories}
            />

            {loading && <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}><CircularProgress /></Box>}
            {error && <Alert severity="error">{error}</Alert>}

            {!loading && !error && (
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' }, gap: 3, mb: 4 }}>
                    {products.map((prod) => (
                        <Box key={prod.id}>
                            <CardProduct producto={prod} />
                        </Box>
                    ))}
                </Box>
            )}

            {!loading && !error && products.length > 0 && (
                <PaginationControls
                    paginaActual={paginaActual}
                    disabledPrev={disabledPrev}
                    disabledNext={disabledNext}
                    setPaginaActual={setPaginaActual}
                />
            )}

            {!loading && !error && products.length === 0 && (
                <Alert severity="info">Buscaste un producto que no tenemos en stock.</Alert>
            )}
        </Container>
    );
};

export default Productos;