import { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Alert } from '@mui/material';
import { useForm } from '../hooks/useForm';

const Contacto = () => {
    const [enviado, setEnviado] = useState(false);
    
    const { form, handleChange, handleSubmit, resetForm } = useForm({
        nombre: '', email: '', asunto: '', mensaje: ''
    });

    const realizarEnvio = () => {
        setEnviado(true);
        resetForm();
    };

    return (
        <Container maxWidth="sm">
            <Typography variant="h4" fontWeight="bold" sx={{ mb: 4, textAlign: "center" }}>Contacto</Typography>
            {enviado && <Alert severity="success" sx={{ mb: 3 }}>¡Mensaje enviado con éxito!</Alert>}
            <Box component="form" onSubmit={(e) => handleSubmit(e, realizarEnvio)} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField required label="Nombre" name="nombre" value={form.nombre} onChange={handleChange} />
                <TextField required label="Email" type="email" name="email" value={form.email} onChange={handleChange} />
                <TextField required label="Asunto" name="asunto" value={form.asunto} onChange={handleChange} />
                <TextField required label="Mensaje" name="mensaje" multiline rows={4} value={form.mensaje} onChange={handleChange} />
                <Button type="submit" variant="contained" color="primary" size="large" sx={{ py: 1.5 }}>
                    Enviar Mensaje
                </Button>
            </Box>
        </Container>
    );
};

export default Contacto;