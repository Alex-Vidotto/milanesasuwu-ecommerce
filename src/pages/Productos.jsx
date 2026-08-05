import { useState } from 'react';
import { Container, Box, Typography, CircularProgress, Alert } from '@mui/material';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';
import { usePagination } from '../hooks/usePagination';
import CardProduct from '../components/CardProduct';
import ProductFilters from '../components/ProductFilters';
import PaginationControls from '../components/PaginationControls';
import LoadingState from '../components/LoadingState';
import ProductGrid from '../components/ProductGrid';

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

            {loading && <LoadingState message="Cargando productos..." />}
            {error && <Alert severity="error">{error}</Alert>}

            {!loading && !error && (
                <ProductGrid products={products} />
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