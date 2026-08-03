import { createContext, useState, useContext } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [usuario, setUsuario] = useState(() => {
        const stored = localStorage.getItem('usuarioActivo');
        return stored ? JSON.parse(stored) : null;
    });

    const login = (email, password) => {

        const usuariosGuardados = JSON.parse(localStorage.getItem('usuariosRegistrados')) || [];

        const usuarioEncontrado = usuariosGuardados.find(u => u.email === email && u.password === password);

        if (usuarioEncontrado) {
            setUsuario(usuarioEncontrado);
            localStorage.setItem('usuarioActivo', JSON.stringify(usuarioEncontrado));
            return { success: true };
        } else {
            return { success: false, message: "Correo o contraseña incorrectos." };
        }
    };

    const logout = () => {
        setUsuario(null);
        localStorage.removeItem('usuarioActivo');
    };

    const registro = (nombre, email, password) => {
        const usuariosGuardados = JSON.parse(localStorage.getItem('usuariosRegistrados')) || [];

        const existe = usuariosGuardados.some(u => u.email === email);
        if (existe) {
            return { success: false, message: 'El correo ya esta registrado' };
        }

        const newUser = { nombre, email, password };
        usuariosGuardados.push(newUser);

        localStorage.setItem('usuariosRegistrados', JSON.stringify(usuariosGuardados));
        return { success: true };
    };

    return (
        <UserContext.Provider value={{ usuario, login, logout, registro }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);