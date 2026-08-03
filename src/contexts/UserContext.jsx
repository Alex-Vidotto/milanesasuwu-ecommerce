import { createContext, useState, useContext } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [usuario, setUsuario] = useState(() => {
        const stored = localStorage.getItem('usuario');
        return stored ? JSON.parse(stored) : null;
    });

    const login = (email, password) => {

        if (password.length < 6) {
            return { success: false, message: 'Contraseña incorrecta' };
        }

        const newUser = { nombre: email.split('@')[0], email };
        setUsuario(newUser);
        localStorage.setItem('usuario', JSON.stringify(newUser));
        return true;
    };

    const logout = () => {
        setUsuario(null);
        localStorage.removeItem('usuario');
    };

    const registro = (nombre, email, password) => {
        const newUser = { nombre, email };
        setUsuario(newUser);
        localStorage.setItem('usuario', JSON.stringify(newUser));
        return true;
    };

    return (
        <UserContext.Provider value={{ usuario, login, logout, registro }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);