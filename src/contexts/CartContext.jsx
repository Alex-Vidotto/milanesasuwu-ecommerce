import { createContext, useState, useContext, useEffect } from 'react';
//sirve para mantener el estado del carrito utilizando localStorage

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [carrito, setCarrito] = useState(() => { //lee si hay items en el carrito antes de iniciarlo vacio
        const stored = localStorage.getItem('carrito');
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (error) {
                console.error(error);
                return [];
            }
        }
        return [];
    });
    const [total, setTotal] = useState(0); //suma el precio de los productos cada vez que se agrega o resta

    useEffect(() => { //se dispara cada vez que cambia el estado del carrito, recalcula el total y actucaliza el carrito
        const nuevoTotal = carrito.reduce((acc, item) => acc + item.price * item.cantidad, 0);
        setTotal(nuevoTotal);
        localStorage.setItem('carrito', JSON.stringify(carrito));
    }, [carrito]);

    const agregarProducto = (producto) => {
        setCarrito((prev) => {
            const existe = prev.find((item) => item.id === producto.id);
            if (existe) {
                return prev.map((item) =>
                    item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
                );
            }
            return [...prev, { ...producto, cantidad: 1 }];
        });
    };

    const restarProducto = (id) => {
        setCarrito((prev) => {
            const lista = Array.isArray(prev) ? prev : [];
            const producto = lista.find((item) => item.id === id);

            if (!producto) return lista;

            if (producto.cantidad <= 1) {
                return lista;
            } else {
                return prev.map((item) =>
                    item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item
                );
            }
        });
    };

    const eliminarProducto = (id) => {
        setCarrito((prev) => prev.filter((item) => item.id !== id));
    };

    const vaciarCarrito = () => {
        setCarrito([]);
    };

    return (
        <CartContext.Provider value={{ carrito, agregarProducto, restarProducto, eliminarProducto, vaciarCarrito, total }}>
            {children}
        </CartContext.Provider>
    );
    //da contexto a sus hijos del carrito, mirar main.jsx
};

export const useCart = () => useContext(CartContext);

//se utiliza en header, detalleprodiucto carrito y perfil