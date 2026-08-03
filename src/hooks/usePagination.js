import { useState } from 'react';

export const usePagination = (initialPage = 1) => {
    const [paginaActual, setPaginaActual] = useState(initialPage);
    const disabledPrev = paginaActual === 1;
    return {
        paginaActual,
        setPaginaActual,
        disabledPrev
    };
};