const BASE_URL = import.meta.env.VITE_API_URL || 'https://api.escuelajs.co/api/v1';

export const apiService = {
    getProducts: async (limit = 8, offset = 0, title = '', categoryId = '') => {
        let url = `${BASE_URL}/products?limit=${limit}&offset=${offset}`;

        if (title) {
            url += `&title=${encodeURIComponent(title)}`;
        }
        if (categoryId) {
            url += `&categoryId=${categoryId}`;
        }

        const response = await fetch(url);
        if (!response.ok) throw new Error('Error al obtener productos desde el servidor');
        return response.json();
    },

    getProductById: async (id) => {
        const response = await fetch(`${BASE_URL}/products/${id}`);
        if (!response.ok) throw new Error('Error al obtener el detalle del producto');
        return response.json();
    },

    getCategories: async () => {
        const response = await fetch(`${BASE_URL}/categories`);
        if (!response.ok) throw new Error('Error al obtener las categorias de los productos');
        return response.json();
    }
};