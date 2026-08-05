import { apiService } from '../services/api';
import { useFetch } from './useFetch';

export const useProductDetail = (id) => {
    const { data: producto, loading, error } = useFetch(
        () => apiService.getProductById(id),
        [id]
    );

    const urlImagen = producto?.images?.[0];
    const imagenValida = (urlImagen && !urlImagen.includes('placeimg.com'))
        ? urlImagen
        : producto ? `https://picsum.photos/id/${Number(producto.id) + 10}/600/400` : '';

    return { producto: producto || null, loading, error, imagenValida };
};