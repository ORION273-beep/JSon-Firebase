import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './todosSlice.js';
import uiReducer from './uiSlice.js';

export const store = configureStore({
	reducer: {
		todos: todosReducer,
		ui: uiReducer,
	},
});
