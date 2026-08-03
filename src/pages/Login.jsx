import { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Alert } from '@mui/material';
import { useUser } from '../contexts/UserContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm } from '../hooks/useForm';
import { validarLogin } from '../utils/validators';

const Login = () => {
    const { login } = useUser();
    const navigate = useNavigate();
    const location = useLocation();

    const mensajeExito = location.state?.mensajeExito;

    const [errorAuth, setErrorAuth] = useState('');

    const { form, errors, handleChange, handleSubmit } = useForm(
        { email: '', password: '' },
        validarLogin
    );

    const realizarLogin = () => {
        const result = login(form.email, form.password);
        if (result.success) {
            navigate('/perfil');
        } else {
            setErrorAuth(result.message)
        }
    };

    return (
        <Container maxWidth="xs">
            <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>Ingresar a mi Cuenta</Typography>
                {mensajeExito && <Alert severity="success" sx={{ width: '100%', mb: 2 }}>{mensajeExito}</Alert>}
                {errorAuth && <Alert severity="error" sx={{ width: '100%', mb: 2 }}>{errorAuth}</Alert>}

                <Box component="form" onSubmit={(e) => handleSubmit(e, realizarLogin)} sx={{ width: '100%' }}>
                    <TextField
                        margin="normal"
                        fullWidth
                        label="Email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        error={!!errors.email}
                        helperText={errors.email}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        label="Password"
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        error={!!errors.password}
                        helperText={errors.password}
                    />
                    <Button type="submit" fullWidth variant="contained" color="primary" sx={{ mt: 3, py: 1.2 }}>
                        Ingresar
                    </Button>
                </Box>
            </Box>
        </Container>
    );
};

export default Login;