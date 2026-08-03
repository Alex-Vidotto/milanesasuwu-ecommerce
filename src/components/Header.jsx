import { AppBar, Toolbar, Typography, Button, Badge, Box } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useCart } from '../contexts/CartContext';
import { useUser } from '../contexts/UserContext';


const Header = () => {
    const { carrito } = useCart();
    const { usuario, logout } = useUser();
    const navigate = useNavigate();

    return (
        <AppBar position="static" color="primary">
            <Toolbar>
                <Typography
                    variant="h6"
                    component={Link}
                    to="/"
                    sx={{
                        flexGrow: 1,
                        textDecoration: 'none',
                        color: 'inherit',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5
                    }}
                >
                    <Box
                        component="img"
                        src="/uwu.png"
                        alt="Logo MilanesasUwU"
                        sx={{
                            width: 35,
                            height: 35,
                            borderRadius: '50%',
                            objectFit: 'cover',
                            bgcolor: 'white',
                            p: 0.2
                        }}
                    />
                    MilanesasUwU Store
                </Typography>

                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    <Button color="inherit" component={Link} to="/">Home</Button>
                    <Button color="inherit" component={Link} to="/productos">Productos</Button>
                    <Button color="inherit" component={Link} to="/contacto">Contacto</Button>

                    {usuario ? (
                        <>
                            <Button color="inherit" component={Link} to="/perfil">Hola, {usuario.nombre}</Button>
                            <Button color="error" variant="contained" size="small" onClick={() => { logout(); navigate('/'); }}>
                                Cerrar sesión
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button color="inherit" component={Link} to="/login">Login</Button>
                            <Button color="inherit" component={Link} to="/registro">Registro</Button>
                        </>
                    )}

                    <Button color="inherit" component={Link} to="/carrito">
                        <Badge badgeContent={carrito.reduce((acc, item) => acc + item.cantidad, 0)} color="secondary">
                            <ShoppingCartIcon />
                        </Badge>
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;