import { Box, Button, Typography } from '@mui/material';

const PaginationControls = ({ paginaActual, disabledPrev, disabledNext, setPaginaActual }) => {
    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 3, mt: 4, py: 3 }}>
            <Button
                variant="outlined"
                color="primary"
                disabled={disabledPrev}
                onClick={() => setPaginaActual((prev) => prev - 1)}
                sx={{
                    minWidth: 120,
                    minHeight: 44,
                    fontWeight: 600,
                    letterSpacing: '0.03em',
                    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                        backgroundColor: 'primary.main',
                        color: '#0A0A0F',
                    },
                }}
            >
                Anterior
            </Button>

            <Typography
                variant="body1"
                sx={{
                    fontWeight: 600,
                    color: '#C9A84C',
                }}
            >
                Pagina {paginaActual}
            </Typography>

            <Button
                variant="outlined"
                color="primary"
                disabled={disabledNext}
                onClick={() => setPaginaActual((prev) => prev + 1)}
                sx={{
                    minWidth: 120,
                    minHeight: 44,
                    fontWeight: 600,
                    letterSpacing: '0.03em',
                    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                        backgroundColor: 'primary.main',
                        color: '#0A0A0F',
                    },
                }}
            >
                Siguiente
            </Button>
        </Box>
    );
};

export default PaginationControls;