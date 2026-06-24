import { Box, TextField, MenuItem } from '@mui/material';

const ProductFilters = ({ search, handleSearchChange, categoryId, handleCategoryChange, categories }) => {

    const idsValidos = [1, 3, 5, 8, 9, 10];

    const categoriasLimpias = categories.filter((cat) =>
        idsValidos.includes(Number(cat.id))
    );

    const traduccionesPorId = {
        1: 'Electrónica',
        3: 'Hogar y Cocina',
        5: 'Deportes y Fitness',
        8: 'Automotriz',
        9: 'Salud y Bienestar',
        10: 'Mascotas'
    };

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
                        {traduccionesPorId[cat.id] || cat.name}
                    </MenuItem>
                ))}
            </TextField>
        </Box>
    );
};

export default ProductFilters;