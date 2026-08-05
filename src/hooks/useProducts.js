import { apiService } from '../services/api';
import { useDebounce } from './useDebounce';
import { useFetch } from './useFetch';

export const useProducts = (page = 1, search = '', categoryId = '') => {
    const LIMIT = 8;
    const debouncedSearch = useDebounce(search);
    const { data: products, loading, error } = useFetch(
        () => {
            const offset = (page - 1) * LIMIT;
            return apiService.getProducts(LIMIT, offset, debouncedSearch, categoryId);
        },
        [page, debouncedSearch, categoryId]
    );
    return { products: products || [], loading, error, LIMIT };
};