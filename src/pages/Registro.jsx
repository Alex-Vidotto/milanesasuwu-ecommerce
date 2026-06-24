import React from 'react';
import { Container, TextField, Button, Typography, Box } from '@mui/material';
import { useUser } from '../contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import { useForm } from '../hooks/useForm';

const validarRegistro = (valores) => {
    const errores = {};
    if (!valores.nombre.trim()) errores.nombre = 'El nombre es obligatorio.';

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

    if (valores.password !== valores.confirmPassword) {
        errores.confirmPassword = 'Las contraseñas ingresadas no coinciden.';
    }
    return errores;
};

const Registro = () => {
    const { registro } = useUser();
    const navigate = useNavigate();

    const { form, errors, handleChange, handleSubmit } = useForm(
        { nombre: '', email: '', password: '', confirmPassword: '' },
        validarRegistro
    );

    const realizarRegistro = () => {
        registro(form.nombre, form.email, form.password);
        navigate('/perfil');
    };

    return (
        <Container maxWidth="xs">
            <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>Crear Cuenta</Typography>

                <Box component="form" onSubmit={(e) => handleSubmit(e, realizarRegistro)} sx={{ width: '100%' }}>
                    <TextField margin="normal" fullWidth label="Nombre" name="nombre" value={form.nombre} onChange={handleChange} error={!!errors.nombre} helperText={errors.nombre} />
                    <TextField margin="normal" fullWidth label="Email" name="email" value={form.email} onChange={handleChange} error={!!errors.email} helperText={errors.email} />
                    <TextField margin="normal" fullWidth label="Contraseña" type="password" name="password" value={form.password} onChange={handleChange} error={!!errors.password} helperText={errors.password} />
                    <TextField margin="normal" fullWidth label="Confirmar Contraseña" type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} error={!!errors.confirmPassword} helperText={errors.confirmPassword} />

                    <Button type="submit" fullWidth variant="contained" color="primary" sx={{ mt: 3, py: 1.5 }}>
                        Registrarse
                    </Button>
                </Box>
            </Box>
        </Container>
    );
};

export default Registro;