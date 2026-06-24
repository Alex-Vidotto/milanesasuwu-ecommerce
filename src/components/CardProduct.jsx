import { Card, CardMedia, CardContent, Typography, Button, CardActions } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const CardProduct = ({ producto }) => {
  const navigate = useNavigate();

  const obtenerImagenValida = (url) => {
    if (!url || url.includes('placeimg.com')) {
      return `https://picsum.photos/id/${producto.id + 10}/300/300`;
    }
    return url;
  };

  return (
    <Card sx={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <CardMedia
        component="img"
        height="220"
        image={obtenerImagenValida(producto.images?.[0])}
        alt={producto.title}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <Typography gutterBottom variant="h6" component="div" noWrap>
            {producto.title}
          </Typography>
          <Typography variant="body1" color="text.primary" fontWeight="bold" sx={{ mb: 1 }}>
            ${producto.price}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Categoria: {producto.category?.name}
          </Typography>
        </div>
      </CardContent>
      <CardActions sx={{ p: 2, pt: 0 }}>
        <Button
          fullWidth
          variant="contained"
          color="primary"
          onClick={() => navigate(`/producto/${producto.id}`)}
        >
          Detalle del producto
        </Button>
      </CardActions>
    </Card>
  );
};

export default CardProduct;