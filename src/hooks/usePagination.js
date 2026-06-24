import { useState } from 'react';

export const usePagination = (items = [], itemsPerPage = 8) => {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(items.length / itemsPerPage) || 1;

    const endIndex = currentPage * itemsPerPage;
    const startIndex = endIndex - itemsPerPage;

    const paginatedItems = items.slice(startIndex, endIndex);

    const nextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage((prev) => prev + 1);
        }
    };

    const prevPage = () => {
        if (currentPage > 1) {
            setCurrentPage((prev) => prev - 1);
        }
    };

    const reset = () => {
        setCurrentPage(1);
    };

    return {
        paginatedItems,
        currentPage,
        totalPages,
        nextPage,
        prevPage,
        reset,
        disabledPrev: currentPage === 1,
        disabledNext: currentPage >= totalPages,
    };
};