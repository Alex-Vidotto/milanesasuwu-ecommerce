import { apiService } from '../services/api';
import { useFetch } from './useFetch';

export const useCategories = () => {
    const { data: categories, loading, error } = useFetch(
        () => apiService.getCategories(),
        []
    );
    return { categories: categories || [], loading, error };
};

//esto solo sirve para el filtro de productos en la pagina productos.jsx