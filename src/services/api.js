const BASE_URL = import.meta.env.VITE_API_URL || 'https://api.escuelajs.co/api/v1';

const fetchSeguro = async (url, mensajeError) => { //funcion auxiliar para hacer peticiones y reutilizarla
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(mensajeError); // error personalizado
        return response.json();
    } catch (err) {
        if (err.name === 'TypeError') {
            throw new Error('No se pudo conectar con el servidor. Verifica internet.'); //no hay conexion
        }
        throw err;
    }
};

export const apiService = {
    getProducts: async (limit = 8, offset = 0, title = '', categoryId = '') => { //trae una lista usando un limite y desde donde(offset) opcionalmente agrega titulo y categoria
        let url = `${BASE_URL}/products?limit=${limit}&offset=${offset}`;

        if (title) {
            url += `&title=${encodeURIComponent(title)}`;
        }
        if (categoryId) {
            url += `&categoryId=${encodeURIComponent(categoryId)}`;
        }

        return fetchSeguro(url, 'error al obtener los productos desde el servidor');
    },

    getProductById: async (id) => { //busca por id
        return fetchSeguro(`${BASE_URL}/products/${id}`, 'error al obtener el detalle del producto');
    },

    getCategories: async () => { // busca o trae por categoria
        return fetchSeguro(`${BASE_URL}/categories`, 'Error al obtener las categorias de los productos');
    }
};

// se utiliza en useProducts, useCategoryFilter, useProductDetail