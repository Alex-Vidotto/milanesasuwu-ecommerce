import { Box, CircularProgress, Typography } from '@mui/material';
//reutilizable de carga

const LoadingState = ({ message = "Cargando..." }) => {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', my: 4 }}>
            <CircularProgress />
            <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
                {message}
            </Typography>
        </Box>
    );
};

export default LoadingState;