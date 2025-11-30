import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateTodo, deleteTodo } from '../store/todosSlice.js';
import { setEdit, clearEdit } from '../store/uiSlice.js';
import {
  ListItem,
  ListItemText,
  ListItemIcon,
  Checkbox,
  IconButton,
  TextField,
  Button,
  Box,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const { editId, editText } = useSelector((state) => state.ui);
  const isEditing = editId === todo.id;

  const handleToggle = () => {
    dispatch(updateTodo({ id: todo.id, updates: { completed: !todo.completed } }));
  };

  const handleDelete = () => dispatch(deleteTodo(todo.id));

  const handleStartEdit = () => dispatch(setEdit({ id: todo.id, text: todo.title }));

  const handleSaveEdit = () => {
    if (editText.trim() && editText !== todo.title) {
      dispatch(updateTodo({ id: todo.id, updates: { title: editText.trim() } }));
    }
    dispatch(clearEdit());
  };

  const handleEditChange = (e) => {
    dispatch(setEdit({ id: todo.id, text: e.target.value }));
  };

  return (
    <ListItem
      secondaryAction={
        <>
          <IconButton onClick={handleStartEdit}>
            <EditIcon />
          </IconButton>
          <IconButton onClick={handleDelete}>
            <DeleteIcon />
          </IconButton>
        </>
      }
      disablePadding
    >
      <ListItemIcon>
        <Checkbox checked={todo.completed} onChange={handleToggle} />
      </ListItemIcon>
      {isEditing ? (
        <Box sx={{ flexGrow: 1, display: 'flex', gap: 1, alignItems: 'center' }}>
          <TextField
            value={editText}
            onChange={handleEditChange}
            fullWidth
            autoFocus
          />
          <Button onClick={handleSaveEdit} variant="outlined" size="small">
            Сохранить
          </Button>
        </Box>
      ) : (
        <ListItemText
          primary={todo.title}
          sx={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
        />
      )}
    </ListItem>
  );
}
