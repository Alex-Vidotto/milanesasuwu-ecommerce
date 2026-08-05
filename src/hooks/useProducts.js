import { apiService } from '../services/api';
import { useDebounce } from './useDebounce';
import { useFetch } from './useFetch';
//hook para la busqueda de productos

export const useProducts = (page = 1, search = '', categoryId = '') => {
    const LIMIT = 8;
    const debouncedSearch = useDebounce(search); //permite que el usuario escriba y la peticion no se realiza en el instante
    const { data: products, loading, error } = useFetch(
        () => {
            const offset = (page - 1) * LIMIT; //calculo super complejo para el producto, 1-1 * 8 es 0 el primer producto
            return apiService.getProducts(LIMIT, offset, debouncedSearch, categoryId);
        },
        [page, debouncedSearch, categoryId]
    );
    return { products: products || [], loading, error, LIMIT };
};

//se usa en home.jsx y productos.jsx