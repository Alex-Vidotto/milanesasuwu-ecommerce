export const obtenerImagenValida = (producto, width = 300, height = 300) => {
    if (!producto.images?.[0] || producto.images[0].includes('placeimg.com')) {
        return `https://picsum.photos/id/${Number(producto.id) + 10}/${width}/${height}`;
    }
    return producto.images[0];
};
