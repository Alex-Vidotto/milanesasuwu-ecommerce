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
                    maxWidth: 480,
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
                    variant="h4"
                    fontWeight="bold"
                    sx={{ mb: 1, textAlign: 'center', color: '#E8E8E8' }}
                >
                    Contacto
                </Typography>
                <Box sx={{ width: 40, height: 2, bgcolor: '#C9A84C', mx: 'auto', mb: 3, borderRadius: 1 }} />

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
            </Box>
        </Box>
    );
};

export default Contacto;