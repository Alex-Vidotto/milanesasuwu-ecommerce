import { useState, useEffect } from 'react';

export const useFetch = (fetchFn, deps = []) => { //funcion de la peticion y array de dependencias
    const [data, setData] = useState(null); //datos que llegan
    const [loading, setLoading] = useState(true); //estado de carga
    const [error, setError] = useState(null); //error?

    useEffect(() => {
        let isMounted = true; //esto evita error si el usuario cambia de pagina en la carga

        const fetchData = async () => {
            setLoading(true);
            setError(null);

            try {
                await new Promise(resolve => setTimeout(resolve, 1000));

                const result = await fetchFn();
                if (isMounted) setData(result);
            } catch (err) {
                if (isMounted) setError(err.message || 'Error de conexión');
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        fetchData();

        return () => {
            isMounted = false;
        }; //funcion de limpieza
    }, deps);

    return { data, loading, error };
};

//se usa en useProduct useCategories y useProductdetail