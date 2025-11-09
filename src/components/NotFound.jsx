
import {
  Container,
  Typography,
  Paper,
} from '@mui/material';

const NotFound = () => {
  return (
    <Container maxWidth="sm" sx={{ mt: 2 }}>
      <Paper elevation={3} sx={{ p: 2 }}>
        <Typography variant="h5" gutterBottom>
          404 - Страница не найдена
        </Typography>
      </Paper>
    </Container>
  );
};

export default NotFound;
