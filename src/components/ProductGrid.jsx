import { Box } from '@mui/material';
import CardProduct from './CardProduct';

const ProductGrid = ({ products }) => {
    return (
        <Box
            sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                gap: 3,
                mb: 4
            }}
        >
            {products.map((prod) => (
                <CardProduct key={prod.id} producto={prod} />
            ))}
        </Box>
    );
};

export default ProductGrid;