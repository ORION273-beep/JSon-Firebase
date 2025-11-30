import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert } from '@mui/material';
import { clearError } from '../store/uiSlice.js';

export default function ErrorAlert() {
  const dispatch = useDispatch();
  const error = useSelector((state) => state.ui.error);

  if (!error) return null;

  return (
    <Alert severity="error" onClose={() => dispatch(clearError())} sx={{ mb: 2 }}>
      Ошибка: {error}
    </Alert>
  );
}
