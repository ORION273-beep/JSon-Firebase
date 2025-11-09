// src/components/TodoDetail.js
import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Container,
  Typography,
  TextField,
  Button,
  ListItem,
  ListItemIcon,
  ListItemText,
  Checkbox,
  Paper,
  Box,
  Stack,
  IconButton,
} from '@mui/material';
import { Edit, Delete, ArrowBack } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import styles from '../app.module.css';
import { API_URL, delay } from '../utils';

const TodoDetail = () => {
  const { id } = useParams();
  const [todo, setTodo] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTodo();
  }, [id]);

  const fetchTodo = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${API_URL}/${id}`);
      await delay(1500);
      setTodo(response.data);
    } catch (error) {
      console.error('Error fetching todo:', error);
      if (error.response && error.response.status === 404) {
        navigate('/404');
      } else {
        navigate('/404');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const updateTodo = async (updates) => {
    setIsLoading(true);
    try {
      await axios.patch(`${API_URL}/${id}`, updates);
      await delay(1500);
      await fetchTodo();
    } catch (error) {
      console.error('Error updating todo:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteTodo = async () => {
    setIsLoading(true);
    try {
      await axios.delete(`${API_URL}/${id}`);
      await delay(1500);
      navigate(-1);
    } catch (error) {
      console.error('Error deleting todo:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const startEdit = () => {
    setEditId(id);
    setEditText(todo.title);
  };

  const saveEdit = async () => {
    if (editText.trim()) {
      await updateTodo({ title: editText });
      setEditId(null);
      setEditText('');
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loader}>
      </div>
    );
  }

  if (!todo) return null;

  return (
    <Container maxWidth="sm" sx={{ mt: 2 }}>
      <Paper elevation={3} sx={{ p: 2 }}>
        <Stack direction="row" alignItems="center" sx={{ mb: 2 }}>
          <IconButton onClick={() => navigate(-1)}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ ml: 1 }}>
            Задача
          </Typography>
        </Stack>
        <ListItem divider>
          <ListItemIcon>
            <Checkbox
              checked={todo.completed}
              onChange={(e) =>
                updateTodo({
                  completed: e.target.checked,
                })
              }
            />
          </ListItemIcon>
          {editId === id ? (
            <Box display="flex" flexGrow={1}>
              <TextField
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                fullWidth
              />
              <Button onClick={saveEdit} sx={{ ml: 1 }}>
                Сохранить
              </Button>
            </Box>
          ) : (
            <ListItemText primary={todo.title} />
          )}
          <Stack direction="row" spacing={0.5}>
            <IconButton onClick={startEdit}>
              <Edit />
            </IconButton>
            <IconButton onClick={deleteTodo}>
              <Delete />
            </IconButton>
          </Stack>
        </ListItem>
      </Paper>
    </Container>
  );
};

export default TodoDetail;
