
import { useEffect, useState } from 'react';
import axios from 'axios';
import debounce from 'lodash.debounce';
import {
  Container,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Checkbox,
  Paper,
  Box,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import styles from '../app.module.css';
import { API_URL, delay } from '../utils';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortAlphabetical, setSortAlphabetical] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(API_URL);
      await delay(1500);
      setTodos(response.data);
    } catch (error) {
      console.error('Error fetching todos:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addTodo = async () => {
    if (newTodo.trim()) {
      setIsLoading(true);
      try {
        await axios.post(API_URL, { title: newTodo, completed: false });
        await delay(1500);
        setNewTodo('');
        await fetchTodos();
      } catch (error) {
        console.error('Error adding todo:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const updateTodo = async (id, updates) => {
    setIsLoading(true);
    try {
      await axios.patch(`${API_URL}/${id}`, updates);
      await delay(1500);
      await fetchTodos();
    } catch (error) {
      console.error('Error updating todo:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const debouncedSearch = debounce((query) => setSearchQuery(query), 300);

  const handleSearchChange = (e) => {
    debouncedSearch(e.target.value);
  };

  const filteredTodos = todos
    .filter((todo) => todo.title.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) =>
      sortAlphabetical
        ? a.title.localeCompare(b.title, undefined, { sensitivity: 'base' })
        : 0,
    );

  return (
    <Container maxWidth="sm" sx={{ mt: 2 }}>
      {isLoading ? (
        <div className={styles.loader}>
        </div>
      ) : (
        <Paper elevation={3} sx={{ p: 2 }}>
          <Typography variant="h5" gutterBottom>
            Список дел (JSON Server)
          </Typography>
          <Box display="flex" sx={{ mb: 2 }}>
            <TextField
              label="Новое дело"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              fullWidth
              variant="outlined"
            />
            <Button
              variant="contained"
              color="primary"
              onClick={addTodo}
              sx={{ ml: 1 }}
              disabled={isLoading}
            >
              Добавить
            </Button>
          </Box>
          <TextField
            label="Поиск по фразе"
            onChange={handleSearchChange}
            fullWidth
            variant="outlined"
            sx={{ mb: 2 }}
          />
          <Button
            variant="outlined"
            onClick={() => setSortAlphabetical(!sortAlphabetical)}
            fullWidth
            sx={{ mb: 2 }}
          >
            {sortAlphabetical
              ? 'Отключить сортировку по алфавиту'
              : 'Включить сортировку по алфавиту'}
          </Button>
          <List>
            {filteredTodos.map((todo) => (
              <ListItem key={todo.id} divider>
                <ListItemButton onClick={() => navigate(`/task/${todo.id}`)}>
                  <ListItemIcon>
                    <Checkbox
                      checked={todo.completed}
                      onChange={(e) =>
                        updateTodo(todo.id, {
                          completed: e.target.checked,
                        })
                      }
                      onClick={(e) => e.stopPropagation()}
                    />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography
                        noWrap
                        sx={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {todo.title}
                      </Typography>
                    }
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Paper>
      )}
    </Container>
  );
};

export default TodoList;
