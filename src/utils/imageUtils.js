export const obtenerImagenValida = (producto) => {
    if (!producto.images?.[0] || producto.images[0].includes('placeimg.com')) {
        return `https://picsum.photos/id/${producto.id + 10}/300/300`;
    }
    return producto.images[0];
};
