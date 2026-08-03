import { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { useDebounce } from './useDebounce';

export const useProducts = (page = 1, search = '', categoryId = '') => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const LIMIT = 8;

    const debouncedSearch = useDebounce(search, 400);

    useEffect(() => {
        const fetchServerSideProducts = async () => {
            try {
                setLoading(true);
                const offset = (page - 1) * LIMIT;
                const data = await apiService.getProducts(LIMIT, offset, debouncedSearch, categoryId);
                setProducts(data);
                setError(null);
            } catch (err) {
                setError(err.message || 'Error con el servidor');
            } finally {
                setTimeout(() => {
                    setLoading(false);
                }, 1500);
            }
        };

        fetchServerSideProducts();
    }, [page, debouncedSearch, categoryId]);

    return { products, loading, error, LIMIT };
};