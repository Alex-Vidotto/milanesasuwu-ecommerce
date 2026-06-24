import { Container, TextField, Button, Typography, Box } from '@mui/material';
import { useUser } from '../contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import { useForm } from '../hooks/useForm';

const validarLogin = (valores) => {
    const errores = {};
    if (!valores.email) {
        errores.email = 'El correo electrónico es obligatorio.';
    } else if (!valores.email.includes('@')) {
        errores.email = 'El formato del email no es válido (falta @).';
    }

    if (!valores.password) {
        errores.password = 'La contraseña es obligatoria.';
    } else if (valores.password.length < 6) {
        errores.password = 'Debe tener un mínimo de 6 caracteres.';
    }
    return errores;
};

const Login = () => {
    const { login } = useUser();
    const navigate = useNavigate();

    const { form, errors, handleChange, handleSubmit } = useForm(
        { email: '', password: '' },
        validarLogin
    );

    const realizarLogin = () => {
        login(form.email, form.password);
        navigate('/perfil');
    };

    return (
        <Container maxWidth="xs">
            <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>Ingresar a mi Cuenta</Typography>

                <Box component="form" onSubmit={(e) => handleSubmit(e, realizarLogin)} sx={{ width: '100%' }}>
                    <TextField
                        margin="normal"
                        fullWidth
                        label="Email"
                        name="email"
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