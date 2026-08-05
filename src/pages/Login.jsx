import { useState } from 'react';
import { TextField } from '@mui/material';
import { useUser } from '../contexts/UserContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm } from '../hooks/useForm';
import { validarLogin } from '../utils/validators';
import AuthFormLayout from '../components/AuthFormLayout';

const Login = () => {
    const { login } = useUser();
    const navigate = useNavigate();
    const location = useLocation();

    const mensajeExito = location.state?.mensajeExito; //aca llega el mensaje de bienvenida si te registraste bien

    const [errorAuth, setErrorAuth] = useState('');

    const { form, errors, handleChange, handleSubmit } = useForm(
        { email: '', password: '' },
        validarLogin
    );

    const realizarLogin = () => {
        const result = login(form.email, form.password);
        if (result.success) {
            navigate('/perfil', { state: { mensajeExito: 'Inicio de sesion exitoso' } });
        } else {
            setErrorAuth(result.message)
        }
    };

    return (
        <AuthFormLayout
            title="Ingresar a mi Cuenta"
            success={mensajeExito}
            error={errorAuth}
            onSubmit={(e) => handleSubmit(e, realizarLogin)}
            submitText="Ingresar"
        >
            <TextField
                margin="normal" fullWidth label="Email" name="email" type="email"
                value={form.email} onChange={handleChange}
                error={!!errors.email} helperText={errors.email}
            />
            <TextField
                margin="normal" fullWidth label="Contraseña" type="password" name="password"
                value={form.password} onChange={handleChange}
                error={!!errors.password} helperText={errors.password}
            />
        </AuthFormLayout>
    );
};

export default Login;