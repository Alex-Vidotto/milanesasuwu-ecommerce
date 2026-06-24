import { AppBar, Toolbar, Typography, Button, Badge, Box } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useCart } from '../contexts/CartContext';
import { useUser } from '../contexts/UserContext';


const navButtonSx = {
    color: '#E8E8E8',
    position: 'relative',
    minHeight: 44,
    minWidth: 44,
    fontWeight: 500,
    letterSpacing: '0.03em',
    transition: 'color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    '&::after': {
        content: '""',
        position: 'absolute',
        bottom: 6,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 0,
        height: '2px',
        bgcolor: '#C9A84C',
        transition: 'width 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
        borderRadius: '1px',
    },
    '&:hover': {
        color: '#C9A84C',
        bgcolor: 'transparent',
        '&::after': {
            width: '100%',
        },
    },
    '&:focus-visible': {
        outline: '2px solid #C9A84C',
        outlineOffset: '2px',
    },
};

const Header = () => {
    const { carrito } = useCart();
    const { usuario, logout } = useUser();
    const navigate = useNavigate();

    return (
        <AppBar
            position="fixed"
            sx={{
                zIndex: 1100,
                background: 'rgba(10, 10, 15, 0.75)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                borderBottom: '1px solid rgba(201, 168, 76, 0.2)',
                boxShadow: '0 4px 30px rgba(0, 0, 0, 0.4)',
            }}
        >
            <Toolbar sx={{ py: 1 }}>
                <Typography
                    variant="h6"
                    component={Link}
                    to="/"
                    sx={{
                        flexGrow: 1,
                        textDecoration: 'none',
                        color: '#C9A84C',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        fontSize: { xs: '0.9rem', sm: '1.1rem' },
                        transition: 'opacity 0.2s ease',
                        '&:hover': {
                            opacity: 0.85,
                        },
                    }}
                >
                    <Box
                        component="img"
                        src="/uwu.png"
                        alt="Logo MilanesasUwU"
                        sx={{
                            width: 38,
                            height: 38,
                            borderRadius: '50%',
                            objectFit: 'cover',
                            bgcolor: 'rgba(255,255,255,0.9)',
                            p: 0.2,
                            border: '2px solid rgba(201, 168, 76, 0.6)',
                            boxShadow: '0 0 10px rgba(201, 168, 76, 0.25)',
                            transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
                        }}
                    />
                    MILANESASUWU STORE
                </Typography>

                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    <Button sx={navButtonSx} component={Link} to="/">Home</Button>
                    <Button sx={navButtonSx} component={Link} to="/productos">Productos</Button>
                    <Button sx={navButtonSx} component={Link} to="/contacto">Contacto</Button>

                    {usuario ? (
                        <>
                            <Button sx={navButtonSx} component={Link} to="/perfil">Hola, {usuario.nombre}</Button>
                            <Button
                                color="error"
                                variant="contained"
                                size="small"
                                onClick={() => { logout(); navigate('/'); }}
                                sx={{
                                    minHeight: 44,
                                    minWidth: 44,
                                    bgcolor: 'rgba(211, 47, 47, 0.75)',
                                    backdropFilter: 'blur(8px)',
                                    border: '1px solid rgba(211, 47, 47, 0.3)',
                                    fontWeight: 600,
                                    letterSpacing: '0.04em',
                                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                                    '&:hover': {
                                        bgcolor: 'rgba(211, 47, 47, 0.9)',
                                        boxShadow: '0 0 12px rgba(211, 47, 47, 0.3)',
                                    },
                                    '&:focus-visible': {
                                        outline: '2px solid #C9A84C',
                                        outlineOffset: '2px',
                                    },
                                }}
                            >
                                Salir
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button sx={navButtonSx} component={Link} to="/login">Login</Button>
                            <Button sx={navButtonSx} component={Link} to="/registro">Registro</Button>
                        </>
                    )}

                    <Button
                        component={Link}
                        to="/carrito"
                        sx={{
                            ...navButtonSx,
                            '&::after': { display: 'none' },
                            '&:hover': {
                                color: '#C9A84C',
                                bgcolor: 'transparent',
                            },
                        }}
                    >
                        <Badge
                            badgeContent={carrito.reduce((acc, item) => acc + item.cantidad, 0)}
                            color="primary"
                            sx={{
                                '& .MuiBadge-badge': {
                                    bgcolor: '#C9A84C',
                                    color: '#0A0A0F',
                                    fontWeight: 700,
                                    fontSize: '0.7rem',
                                },
                            }}
                        >
                            <ShoppingCartIcon />
                        </Badge>
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;