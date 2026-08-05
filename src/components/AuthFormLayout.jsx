import { Container, Typography, Box, Alert, Button } from '@mui/material';

const AuthFormLayout = ({ title, error, success, onSubmit, children, submitText }) => { //lo que resive para las plantilas
    return (
        <Container maxWidth="xs">
            <Box sx={{ mt: { xs: 4, sm: 8 }, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>{title}</Typography>

                {success && <Alert severity="success" sx={{ width: '100%', mb: 2 }}>{success}</Alert>}
                {error && <Alert severity="error" sx={{ width: '100%', mb: 2 }}>{error}</Alert>}

                <Box component="form" noValidate onSubmit={onSubmit} sx={{ width: '100%' }}>
                    {children}
                    <Button type="submit" fullWidth variant="contained" color="primary" sx={{ mt: 3, py: 1.2 }}>
                        {submitText}
                    </Button>
                </Box>
            </Box>
        </Container>
    );
};

export default AuthFormLayout;