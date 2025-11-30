import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo } from '../store/todosSlice.js';
import { setNewTodo, setSearchQuery } from '../store/uiSlice.js';
import { Box, TextField, Button, Stack } from '@mui/material';

export default function TodoForm() {
  const dispatch = useDispatch();
  const { newTodo, searchQuery } = useSelector((state) => state.ui);

  const handleAdd = () => {
    if (newTodo.trim()) {
      dispatch(addTodo(newTodo));
      dispatch(setNewTodo(''));
    }
  };

  const handleSearchChange = (e) => {
    dispatch(setSearchQuery(e.target.value));
  };

  return (
    <Stack spacing={2} mb={2}>
      <Box display="flex" gap={1}>
        <TextField
          label="Новое дело"
          value={newTodo}
          onChange={(e) => dispatch(setNewTodo(e.target.value))}
          fullWidth
        />
        <Button variant="contained" onClick={handleAdd}>
          Добавить
        </Button>
      </Box>
      <TextField
        label="Поиск по фразе"
        value={searchQuery}
        onChange={handleSearchChange}
        fullWidth
      />
    </Stack>
  );
}
