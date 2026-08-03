import { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Alert } from '@mui/material';
import { useUser } from '../contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import { useForm } from '../hooks/useForm';
import { validarRegistro } from '../utils/validators';

const Registro = () => {
    const { registro } = useUser();
    const navigate = useNavigate();
    const [errorReg, setErrorReg] = useState('');

    const { form, errors, handleChange, handleSubmit } = useForm(
        { nombre: '', email: '', password: '', confirmPassword: '' },
        validarRegistro
    );

    const realizarRegistro = () => {

        const result = registro(form.nombre, form.email, form.password);
        if (result.success) {
            navigate('/login', { state: { mensajeExito: 'Registro exitoso, por favor inicie sesion' } });
        } else {
            setErrorReg(result.message)
        }
    };

    return (
        <Container maxWidth="xs">
            <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>Crear Cuenta</Typography>

                {errorReg && <Alert severity='error' sx={{ width: '100%', mb: 2 }}>{errorReg}</Alert>}
                <Box component="form" onSubmit={(e) => handleSubmit(e, realizarRegistro)} sx={{ width: '100%' }}>
                    <TextField margin="normal" fullWidth label="Nombre" name="nombre" value={form.nombre} onChange={handleChange} error={!!errors.nombre} helperText={errors.nombre} />
                    <TextField margin="normal" fullWidth label="Email" name="email" type='email' value={form.email} onChange={handleChange} error={!!errors.email} helperText={errors.email} />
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