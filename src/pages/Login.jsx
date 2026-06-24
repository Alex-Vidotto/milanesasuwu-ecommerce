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
        <Box
            sx={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '600px',
                    height: '600px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
                    pointerEvents: 'none',
                },
            }}
        >
            <Box
                sx={{
                    p: 5,
                    borderRadius: 4,
                    background: 'rgba(255,255,255,0.03)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(201,168,76,0.2)',
                    boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
                    position: 'relative',
                    zIndex: 1,
                    width: '100%',
                    maxWidth: 420,
                }}
            >
                <Typography
                    variant="overline"
                    sx={{
                        color: '#C9A84C',
                        letterSpacing: '0.2em',
                        textAlign: 'center',
                        display: 'block',
                        mb: 1,
                    }}
                >
                    MILANESASUWU STORE
                </Typography>
                <Typography
                    variant="h5"
                    fontWeight="bold"
                    sx={{ mb: 1, textAlign: 'center', color: '#E8E8E8' }}
                >
                    Ingresar a mi Cuenta
                </Typography>
                <Box sx={{ width: 40, height: 2, bgcolor: '#C9A84C', mx: 'auto', mb: 3, borderRadius: 1 }} />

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
        </Box>
    );
};

export default Login;