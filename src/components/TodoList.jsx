import React from 'react';
import { useSelector } from 'react-redux';
import { List } from '@mui/material';
import TodoItem from './TodoItem.jsx';

export default function TodoList() {
  const filteredItems = useSelector((state) => state.todos.filteredItems);

  return (
    <List sx={{ width: '100%' }}>
      {filteredItems.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </List>
  );
}
