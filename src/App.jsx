import { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Typography, List, ListItem, ListItemText, ListItemIcon, Checkbox, Paper } from '@mui/material';

export const App = ()  => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/todos')
      .then(response => setTodos(response.data))
      .catch(error => console.error('Error fetching todos:', error));
  }, []);

  return (
    <Container maxWidth="sm" style={{ marginTop: '20px' }}>
      <Paper elevation={3} style={{ padding: '20px' }}>
        <Typography variant="h5" gutterBottom>Список дел (из JSON Placeholder)</Typography>
        <List>
          {todos.map(todo => (
            <ListItem key={todo.id} divider>
              <ListItemIcon>
                <Checkbox checked={todo.completed} disabled />
              </ListItemIcon>
              <ListItemText primary={todo.title} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Container>
  );
};


