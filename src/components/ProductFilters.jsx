import { Box, TextField, MenuItem } from '@mui/material';

const ProductFilters = ({ search, handleSearchChange, categoryId, handleCategoryChange, categories }) => {

    const categoriasConfiables = {
        "Clothes": "Ropa",
        "Furniture": "Muebles",
        "Toys": "Juguetes",
        "majito estuvo aqui": "Zapatos",
        "Computer Category": "Computación",
        "Stationary": "Librería",
        "Mob": "Celulares"
    };

    const categoriasLimpias = categories
        ? categories.filter(cat => categoriasConfiables[cat.name] !== undefined)
        : [];

    return (
        <Box sx={{ display: 'flex', gap: 2, mb: 4, flexDirection: { xs: 'column', sm: 'row' } }}>
            <TextField
                label="Buscar producto por nombre..."
                variant="outlined"
                fullWidth
                value={search}
                onChange={handleSearchChange}
            />
            <TextField
                select
                label="Categoría"
                value={categoryId}
                onChange={handleCategoryChange}
                sx={{ minWidth: 200 }}
            >
                <MenuItem value="">Todas</MenuItem>
                {categoriasLimpias.map((cat) => (
                    <MenuItem key={cat.id} value={cat.id}>
                        {categoriasConfiables[cat.name]}
                    </MenuItem>
                ))}
            </TextField>
        </Box>
    );
};

export default ProductFilters;