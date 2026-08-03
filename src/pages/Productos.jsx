import { useState } from 'react';
import { Container, Box, Typography, CircularProgress, Alert } from '@mui/material';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';
import { usePagination } from '../hooks/usePagination';
import CardProduct from '../components/CardProduct';
import ProductFilters from '../components/ProductFilters';
import PaginationControls from '../components/PaginationControls';

const Productos = () => {
    const [search, setSearch] = useState('');
    const [categoryId, setCategoryId] = useState('');

    const { paginaActual, setPaginaActual, disabledPrev } = usePagination(1);

    const { products, loading, error, LIMIT } = useProducts(paginaActual, search, categoryId);
    const { categories, error: errorCategorias } = useCategories();

    const handleSearchChange = (e) => {
        setSearch(e.target.value);
        setPaginaActual(1);
    };

    const handleCategoryChange = (e) => {
        setCategoryId(e.target.value);
        setPaginaActual(1);
    };

    const isNextDisabled = products.length < LIMIT;

    return (
        <Container maxWidth="lg">
            <Typography variant="h4" fontWeight="bold" sx={{ mb: 4 }}>Listado de productos</Typography>

            {errorCategorias && <Alert severity="warning" sx={{ mb: 2 }}>{errorCategorias}</Alert>}

            <ProductFilters
                search={search}
                handleSearchChange={handleSearchChange}
                categoryId={categoryId}
                handleCategoryChange={handleCategoryChange}
                categories={categories}
            />

            {loading && (
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', my: 4 }}>
                    <CircularProgress />
                    <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>Cargando productos...</Typography>
                </Box>
            )}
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

            {!loading && !error && (products.length > 0 || paginaActual > 1) && (
                <PaginationControls
                    paginaActual={paginaActual}
                    disabledPrev={disabledPrev}
                    disabledNext={isNextDisabled}
                    setPaginaActual={setPaginaActual}
                />
            )}

            {!loading && !error && products.length === 0 && paginaActual === 1 && (
                <Alert severity="info">No encontramos productos que coincidan con tu búsqueda.</Alert>
            )}
        </Container>
    );
};

export default Productos;