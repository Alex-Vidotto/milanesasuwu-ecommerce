import { Box, Container, Typography, Link } from '@mui/material';

const Footer = () => {
    return (
        <Box
            component="footer"
            sx={{
                bgcolor: '#05050A',
                color: '#E8E8E8',
                py: 6,
                mt: 'auto',
                borderTop: '1px solid rgba(201, 168, 76, 0.3)',
            }}
        >
            <Container maxWidth="lg">
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            sm: '1fr 1fr 1fr',
                        },
                        gap: 4,
                        '& > :not(:last-child)': {
                            sm: {
                                borderRight: '1px solid rgba(201, 168, 76, 0.15)',
                                pr: 4,
                            },
                        },
                    }}
                >
                    <Box>
                        <Typography
                            variant="h6"
                            fontWeight="bold"
                            gutterBottom
                            sx={{
                                color: '#C9A84C',
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                            }}
                        >
                            MilanesasUwU Store
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#9E9E9E', lineHeight: 1.7 }}>
                            La mejor tienda de estafas de japon.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography
                            variant="h6"
                            fontWeight="bold"
                            gutterBottom
                            sx={{
                                color: '#C9A84C',
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                            }}
                        >
                            Contacto
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#9E9E9E', lineHeight: 1.7 }}>
                            Email: contacto@milanesasUwU.com
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#9E9E9E', lineHeight: 1.7 }}>
                            Tel: +81 80 1234-5678
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#9E9E9E', lineHeight: 1.7 }}>
                            Dirección: Calle Hitohito 123, Tokyo
                        </Typography>
                    </Box>

                    <Box>
                        <Typography
                            variant="h6"
                            fontWeight="bold"
                            gutterBottom
                            sx={{
                                color: '#C9A84C',
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                            }}
                        >
                            Enlaces Rápidos
                        </Typography>
                        <Link
                            href="/productos"
                            underline="hover"
                            display="block"
                            sx={{
                                color: '#9E9E9E',
                                py: 0.4,
                                transition: 'color 0.25s ease',
                                '&:hover': { color: '#C9A84C' },
                            }}
                        >
                            Productos
                        </Link>
                        <Link
                            href="/contacto"
                            underline="hover"
                            display="block"
                            sx={{
                                color: '#9E9E9E',
                                py: 0.4,
                                transition: 'color 0.25s ease',
                                '&:hover': { color: '#C9A84C' },
                            }}
                        >
                            Contacto
                        </Link>
                        <Link
                            href="#"
                            underline="hover"
                            display="block"
                            sx={{
                                color: '#9E9E9E',
                                py: 0.4,
                                transition: 'color 0.25s ease',
                                '&:hover': { color: '#C9A84C' },
                            }}
                        >
                            Instagram
                        </Link>
                    </Box>
                </Box>

                <Box
                    sx={{
                        textAlign: 'center',
                        mt: 4,
                        pt: 2,
                        borderTop: '1px solid rgba(201, 168, 76, 0.15)',
                        opacity: 0.6,
                    }}
                >
                    <Typography variant="body2" sx={{ color: '#9E9E9E' }}>
                        Copyright © MilanesasUwU Store. {new Date().getFullYear()}. Todos los derechos reservados a gemini. La AI es solo responsable por el código, no por las estafas de esta tienda.
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};

export default Footer;