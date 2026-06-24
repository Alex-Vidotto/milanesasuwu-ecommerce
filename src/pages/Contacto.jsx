import { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Alert } from '@mui/material';

const Contacto = () => {
    const [form, setForm] = useState({ nombre: '', email: '', asunto: '', mensaje: '' });
    const [enviado, setEnviado] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setEnviado(true);
        setForm({ nombre: '', email: '', asunto: '', mensaje: '' });
    };

    return (
        <Container maxWidth="sm">
            <Typography variant="h4" fontWeight="bold" sx={{ mb: 4, textAlign: "center" }}>Contacto</Typography>
            {enviado && <Alert severity="success" sx={{ mb: 3 }}>¡Mensaje enviado con éxito!</Alert>}
            <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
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