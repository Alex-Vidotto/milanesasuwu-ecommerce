import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export const useProductDetail = (id) => {
    const [producto, setProducto] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                setLoading(true);
                const data = await apiService.getProductById(id);
                setProducto(data);
                setError(null);
            } catch (err) {
                setError(err.message || 'Error al cargar el detalle del producto');
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchDetail();
        }
    }, [id]);

    const urlImagen = producto?.images?.[0];
    const imagenValida = (urlImagen && !urlImagen.includes('placeimg.com'))
        ? urlImagen
        : producto ? `https://picsum.photos/id/${Number(producto.id) + 10}/600/400` : '';

    return { producto, loading, error, imagenValida };
};