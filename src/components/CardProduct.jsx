import { Card, CardMedia, CardContent, Typography, Button, CardActions, Box } from '@mui/material';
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
    <Card
      sx={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 8px 32px rgba(201, 168, 76, 0.18)',
        },
        '&:hover .card-overlay': {
          opacity: 1,
        },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="220"
          image={obtenerImagenValida(producto.images?.[0])}
          alt={producto.title}
          sx={{ objectFit: 'cover' }}
        />
        <Box
          className="card-overlay"
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(180deg, transparent 40%, rgba(201,168,76,0.15) 100%)',
            opacity: 0,
            transition: 'opacity 0.35s ease',
            pointerEvents: 'none',
          }}
        />
      </Box>
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <Typography gutterBottom variant="h6" component="div" noWrap sx={{ color: 'text.primary' }}>
            {producto.title}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              mb: 1,
              color: '#C9A84C',
              fontWeight: 800,
              fontSize: '1.15rem',
            }}
          >
            ${producto.price}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: 'text.secondary',
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            Categoria: {producto.category?.name}
          </Typography>
        </div>
      </CardContent>
      <CardActions sx={{ p: 2, pt: 0 }}>
        <Button
          fullWidth
          variant="outlined"
          color="primary"
          onClick={() => navigate(`/producto/${producto.id}`)}
          sx={{
            minHeight: 44,
            fontWeight: 600,
            letterSpacing: '0.03em',
            transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              backgroundColor: 'primary.main',
              color: '#0A0A0F',
            },
          }}
        >
          Detalle del producto
        </Button>
      </CardActions>
    </Card>
  );
};

export default CardProduct;