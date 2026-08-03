import { Box, Container, Typography, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const Footer = () => {
    return (
        <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 4, mt: 'auto' }}>
            <Container maxWidth="lg">
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            sm: '1fr 1fr 1fr'
                        },
                        gap: 4
                    }}
                >
                    <Box>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                            MilanesasUwU Store
                        </Typography>
                        <Typography variant="body2">
                            La mejor tienda de productos de dudosa calidad de japon.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                            Contacto
                        </Typography>
                        <Typography variant="body2">Email: contacto@milanesasUwU.com</Typography>
                        <Typography variant="body2">Tel: +81 80 1234-5678</Typography>
                        <Typography variant="body2">Dirección: Calle Hitohito 123, Tokyo</Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                            Enlaces Rápidos
                        </Typography>
                        <Link component={RouterLink} to="/productos" color="inherit" underline="hover" display="block">Productos</Link>
                        <Link component={RouterLink} to="/contacto" color="inherit" underline="hover" display="block">Contacto</Link>
                        <Link component={RouterLink} to="#" color="inherit" underline="hover" display="block">Instagram</Link>
                    </Box>
                </Box>

                <Box sx={{ textAlign: 'center', mt: 4, pt: 2, borderTop: '1px solid rgba(255,255,255,0.2)' }}>
                    <Typography variant="body2">
                        Copyright © MilanesasUwU Store. {new Date().getFullYear()}. Todos los derechos reservados a gemini. La AI es solo responsable por el código, no por las estafas de esta tienda.
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};

export default Footer;