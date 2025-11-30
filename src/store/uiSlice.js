import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
	name: 'ui',
	initialState: {
		newTodo: '',
		searchQuery: '',
		editId: null,
		editText: '',
		error: null,
	},
	reducers: {
		setNewTodo: (state, action) => {
			state.newTodo = action.payload;
		},
		setSearchQuery: (state, action) => {
			state.searchQuery = action.payload;
		},
		setEdit: (state, action) => {
			state.editId = action.payload.id;
			state.editText = action.payload.text;
		},
		clearEdit: (state) => {
			state.editId = null;
			state.editText = '';
		},
		setError: (state, action) => {
			state.error = action.payload;
		},
		clearError: (state) => {
			state.error = null;
		},
	},
});

export const { setNewTodo, setSearchQuery, setEdit, clearEdit, setError, clearError } =
	uiSlice.actions;
export default uiSlice.reducer;
