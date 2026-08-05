import { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Badge, Box, IconButton, Menu, MenuItem } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useCart } from '../contexts/CartContext';
import { useUser } from '../contexts/UserContext';

const Header = () => {
    const { carrito } = useCart();
    const { usuario, logout } = useUser();
    const navigate = useNavigate();

    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);//es tru cuando anchorEl tiene valor para el desplgable del menu

    const handleMenuClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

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

                <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2, alignItems: 'center' }}>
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
                </Box>

                <Button color="inherit" component={Link} to="/carrito">
                    <Badge badgeContent={carrito.reduce((acc, item) => acc + item.cantidad, 0)} color="secondary">
                        <ShoppingCartIcon />
                    </Badge>
                </Button>

                <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
                    <IconButton color="inherit" onClick={handleMenuClick}>
                        <MenuIcon />
                    </IconButton>
                    <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
                        <MenuItem onClick={handleMenuClose} component={Link} to="/">Home</MenuItem>
                        <MenuItem onClick={handleMenuClose} component={Link} to="/productos">Productos</MenuItem>
                        <MenuItem onClick={handleMenuClose} component={Link} to="/contacto">Contacto</MenuItem>

                        {usuario ? (
                            <>
                                <MenuItem onClick={handleMenuClose} component={Link} to="/perfil">Perfil</MenuItem>
                                <MenuItem onClick={() => { handleMenuClose(); logout(); navigate('/'); }}>Cerrar sesión</MenuItem>
                            </>
                        ) : (
                            <>
                                <MenuItem onClick={handleMenuClose} component={Link} to="/login">Login</MenuItem>
                                <MenuItem onClick={handleMenuClose} component={Link} to="/registro">Registro</MenuItem>
                            </>
                        )}
                    </Menu>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;