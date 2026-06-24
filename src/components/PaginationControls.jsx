import { Box, Button, Typography } from '@mui/material';

const PaginationControls = ({ paginaActual, disabledPrev, disabledNext, setPaginaActual }) => {
    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 3, mt: 4, py: 2 }}>
            <Button
                variant="outlined"
                disabled={disabledPrev}
                onClick={() => setPaginaActual((prev) => prev - 1)}
            >
                Anterior
            </Button>

            <Typography variant="body1" fontWeight="medium">
                Pagina {paginaActual}
            </Typography>

            <Button
                variant="outlined"
                disabled={disabledNext}
                onClick={() => setPaginaActual((prev) => prev + 1)}
            >
                Siguiente
            </Button>
        </Box>
    );
};

export default PaginationControls;