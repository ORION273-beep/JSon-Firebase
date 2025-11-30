import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodos, filterTodos } from './store/todosSlice.js';
import debounce from 'lodash.debounce';
import { Container, Typography, Paper } from '@mui/material';
import TodoForm from './components/TodoForm.jsx';
import TodoList from './components/TodoList.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import ErrorAlert from './components/ErrorAlert.jsx';

export default function App() {
  const dispatch = useDispatch();
  const { status } = useSelector((state) => state.todos);
  const { searchQuery } = useSelector((state) => state.ui);

  const debouncedFilterRef = useRef();

  useEffect(() => {
    debouncedFilterRef.current = debounce((query) => {
      dispatch(filterTodos(query));
    }, 300);

    return () => {
      debouncedFilterRef.current?.cancel();
    };
  }, [dispatch]);

  useEffect(() => {
    debouncedFilterRef.current?.(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  if (status === 'loading') {
    return <LoadingSpinner />;
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom align="center">
          Список дел
        </Typography>
        <ErrorAlert />
        <TodoForm />
        <TodoList />
      </Paper>
    </Container>
  );
}
