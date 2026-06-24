import { createContext, useState, useContext } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [usuario, setUsuario] = useState(null);

    const login = (email, password) => {
        setUsuario({
            nombre: email.split('@')[0],
            email: email
        });
        return true;
    };

    const logout = () => {
        setUsuario(null);
    };

    const registro = (nombre, email, password) => {
        setUsuario({ nombre, email });
        return true;
    };

    return (
        <UserContext.Provider value={{ usuario, login, logout, registro }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);