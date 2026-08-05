import { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Alert } from '@mui/material';
import { useForm } from '../hooks/useForm';
import { validarContacto } from '../utils/validators';

const Contacto = () => {
    const [enviado, setEnviado] = useState(false);

    const { form, errors, handleChange, handleSubmit, resetForm } = useForm(
        { nombre: '', email: '', asunto: '', mensaje: '' },
        validarContacto
    );

    const realizarEnvio = () => {
        setEnviado(true);
        resetForm();
    };

    return (
        <Container maxWidth="sm">
            <Typography variant="h4" fontWeight="bold" sx={{ mt: { xs: 2, sm: 4 }, mb: 4, textAlign: "center" }}>Contacto</Typography>
            {enviado && <Alert severity="success" sx={{ mb: 3 }}>¡Mensaje enviado con éxito!</Alert>}
            <Box component="form" noValidate onSubmit={(e) => handleSubmit(e, realizarEnvio)} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField required label="Nombre" name="nombre" value={form.nombre} onChange={handleChange} error={!!errors.nombre} helperText={errors.nombre} />
                <TextField required label="Email" type="email" name="email" value={form.email} onChange={handleChange} error={!!errors.email} helperText={errors.email} />
                <TextField required label="Asunto" name="asunto" value={form.asunto} onChange={handleChange} error={!!errors.asunto} helperText={errors.asunto} />
                <TextField required label="Mensaje" name="mensaje" multiline rows={4} value={form.mensaje} onChange={handleChange} error={!!errors.mensaje} helperText={errors.mensaje} />
                <Button type="submit" variant="contained" color="primary" size="large" sx={{ py: 1.5 }}>
                    Enviar Mensaje
                </Button>
            </Box>
        </Container>
    );
};

export default Contacto;