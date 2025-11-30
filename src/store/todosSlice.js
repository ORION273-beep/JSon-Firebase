import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = import.meta.env.VITE_TODO_API_URL;

export const fetchTodos = createAsyncThunk(
	'todos/fetchTodos',
	async (_, { rejectWithValue }) => {
		try {
			const { data } = await axios.get(API_URL);
			return data;
		} catch (err) {
			return rejectWithValue(err.message);
		}
	},
);

export const addTodo = createAsyncThunk(
	'todos/addTodo',
	async (title, { rejectWithValue }) => {
		try {
			const { data } = await axios.post(API_URL, {
				title: title.trim(),
				completed: false,
			});
			return data;
		} catch (err) {
			return rejectWithValue(err.message);
		}
	},
);

export const updateTodo = createAsyncThunk(
	'todos/updateTodo',
	async ({ id, updates }, { rejectWithValue }) => {
		try {
			const { data } = await axios.patch(`${API_URL}/${id}`, updates);
			return data;
		} catch (err) {
			return rejectWithValue(err.message);
		}
	},
);

export const deleteTodo = createAsyncThunk(
	'todos/deleteTodo',
	async (id, { rejectWithValue }) => {
		try {
			await axios.delete(`${API_URL}/${id}`);
			return id;
		} catch (err) {
			return rejectWithValue(err.message);
		}
	},
);

const todosSlice = createSlice({
	name: 'todos',
	initialState: {
		items: [],
		filteredItems: [],
		status: 'idle',
		error: null,
	},
	reducers: {
		filterTodos(state, action) {
			const query = action.payload.toLowerCase();
			state.filteredItems = state.items.filter((todo) =>
				todo.title.toLowerCase().includes(query),
			);
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchTodos.pending, (state) => {
				state.status = 'loading';
				state.error = null;
			})
			.addCase(fetchTodos.fulfilled, (state, action) => {
				state.status = 'succeeded';
				state.items = action.payload;
				state.filteredItems = action.payload;
			})
			.addCase(fetchTodos.rejected, (state, action) => {
				state.status = 'failed';
				state.error = action.payload;
			})
			.addCase(addTodo.fulfilled, (state, action) => {
				state.items.push(action.payload);
				state.filteredItems = state.items;
			})
			.addCase(updateTodo.fulfilled, (state, action) => {
				const index = state.items.findIndex((t) => t.id === action.payload.id);
				if (index !== -1) state.items[index] = action.payload;
				state.filteredItems = state.items;
			})
			.addCase(deleteTodo.fulfilled, (state, action) => {
				state.items = state.items.filter((t) => t.id !== action.payload);
				state.filteredItems = state.items;
			});
	},
});

export const { filterTodos } = todosSlice.actions;
export default todosSlice.reducer;
