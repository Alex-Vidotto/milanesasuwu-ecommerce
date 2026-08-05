import { useState } from 'react';
//maneja la paginacion y desactiva los botones

export const usePagination = (initialPage = 1) => {
    const [paginaActual, setPaginaActual] = useState(initialPage);
    const disabledPrev = paginaActual === 1;
    return {
        paginaActual,
        setPaginaActual,
        disabledPrev
    };
};