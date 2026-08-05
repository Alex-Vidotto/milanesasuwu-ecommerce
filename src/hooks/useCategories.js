import { apiService } from '../services/api';
import { useFetch } from './useFetch';

export const useCategories = () => {
    const { data: categories, loading, error } = useFetch(
        () => apiService.getCategories(),
        []
    );
    return { categories: categories || [], loading, error };
};